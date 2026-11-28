import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, firebaseListo } from './firebase';

export const VENTANA_MS = 5 * 60 * 1000; // ventana de tiempo acotada: 5 minutos
export const PREFIJO = 'ASIST-UTEM';

const azar = () => Math.random().toString(36).slice(2, 8).toUpperCase();
const generarId = () => azar().slice(0, 6);
const generarNonce = () => azar() + azar();

export function construirPayload(sesion) {
  return `${PREFIJO}|${sesion.id}|${sesion.nonce}|${sesion.expira}`;
}

export function parsearPayload(texto) {
  const partes = String(texto || '').trim().split('|');
  if (partes.length !== 4 || partes[0] !== PREFIJO) {
    throw new Error('No es un código de asistencia válido.');
  }
  const [, id, nonce, expira] = partes;
  if (!/^[A-Z0-9]{6}$/.test(id) || !/^[A-Z0-9]{8,12}$/.test(nonce)) {
    throw new Error('El código está mal formado.');
  }
  const expiraEpoch = Number(expira);
  if (!Number.isFinite(expiraEpoch)) {
    throw new Error('El código no tiene una hora de expiración válida.');
  }
  return { id, nonce, expiraEpoch };
}

function sesionRef(id) {
  return doc(db, 'sesiones', id);
}

function asistentesRef(id) {
  return collection(db, 'sesiones', id, 'asistentes');
}

export async function crearSesion(curso) {
  if (!firebaseListo) throw new Error('Faltan las variables de Firebase en .env.local');
  const sesion = {
    id: generarId(),
    curso: curso.trim() || 'Sin curso',
    nonce: generarNonce(),
    expira: Date.now() + VENTANA_MS,
    estado: 'activa',
  };
  await setDoc(sesionRef(sesion.id), {
    curso: sesion.curso,
    estado: sesion.estado,
    nonce: sesion.nonce,
    expiraEpoch: sesion.expira,
    inicio: serverTimestamp(),
  });
  return sesion;
}

export async function rotarSesion(sesion) {
  const nonce = generarNonce();
  await updateDoc(sesionRef(sesion.id), { nonce });
  return { ...sesion, nonce };
}

export async function cerrarSesion(id) {
  await updateDoc(sesionRef(id), { estado: 'cerrada' });
}

export async function registrarAsistencia(payload, nombre) {
  if (!firebaseListo) throw new Error('Faltan las variables de Firebase en .env.local');
  const alumno = String(nombre || '').trim();
  if (alumno.length < 3) throw new Error('Escribe tu nombre antes de escanear.');

  const codigo = parsearPayload(payload);
  const snap = await getDoc(sesionRef(codigo.id));
  if (!snap.exists()) throw new Error('La sesión no existe.');
  const sesion = snap.data();

  if (sesion.estado !== 'activa') throw new Error('La sesión ya fue cerrada.');
  if (sesion.expiraEpoch < Date.now()) throw new Error('La ventana de asistencia ya terminó.');
  if (sesion.nonce !== codigo.nonce) throw new Error('Este código ya no es válido. Pide uno nuevo.');

  const clave = `${codigo.nonce}-${alumno.toLowerCase().replace(/\s+/g, '-')}`;
  await setDoc(doc(asistentesRef(codigo.id), clave), {
    nombre: alumno,
    nonce: codigo.nonce,
    registradoEn: serverTimestamp(),
  });
  return {
    id: codigo.id,
    nombre: alumno,
    sesion: {
      id: codigo.id,
      curso: sesion.curso,
      estado: sesion.estado,
      nonce: sesion.nonce,
      expira: sesion.expiraEpoch,
    },
  };
}

function mapear(snapshot) {
  return snapshot.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      nombre: data.nombre,
      registradoEn: data.registradoEn?.toMillis?.() ?? null,
    };
  });
}

export function suscribirAsistentes(id, onChange, onError) {
  const q = query(asistentesRef(id), orderBy('registradoEn'));
  return onSnapshot(q, onChange, onError);
}

export async function obtenerAsistentes(id) {
  const q = query(asistentesRef(id), orderBy('registradoEn'));
  const snap = await getDocs(q);
  return mapear(snap);
}
