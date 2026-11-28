import { useEffect, useState } from 'react';
import { suscribirAsistentes } from '../services/asistencia';

/** Cuatro estados explícitos: cargando | vacio | listo | error */
export function useAsistentes(id) {
  const [estado, setEstado] = useState('cargando');
  const [asistentes, setAsistentes] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return undefined;
    setEstado('cargando');
    setError(null);

    const cancelar = suscribirAsistentes(
      id,
      (snap) => {
        const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setAsistentes(lista);
        setEstado(lista.length ? 'listo' : 'vacio');
      },
      (err) => {
        setError(err?.message || 'No se pudo cargar el listado.');
        setEstado('error');
      }
    );
    return () => cancelar(); // limpieza de la suscripción al salir de la pantalla
  }, [id]);

  return { estado, asistentes, error };
}
