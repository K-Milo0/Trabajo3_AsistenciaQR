import { CameraView } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Boton from '../src/components/Boton';
import EstadoAsync from '../src/components/EstadoAsync';
import { useSesion } from '../src/context/SesionContext';
import { usePermisoCamara } from '../src/hooks/usePermisoCamara';
import { registrarAsistencia } from '../src/services/asistencia';
import { ETIQUETA_MEDICION, finMedicion, iniciarMedicion } from '../src/utils/medicion';

export default function Escanear() {
  const router = useRouter();
  const { nombreAlumno, setNombreAlumno, setSesion } = useSesion();
  const permiso = usePermisoCamara();
  const [estado, setEstado] = useState('inactivo');
  const [mensaje, setMensaje] = useState(null);
  const [manual, setManual] = useState('');
  const [medicion, setMedicion] = useState(null);
  const procesando = useRef(false);
  const inicio = useRef(null);
  const ultimo = useRef(null);

  const procesar = async (payload) => {
    if (procesando.current || !payload || payload === ultimo.current) return;
    procesando.current = true;
    ultimo.current = payload;
    inicio.current = iniciarMedicion();
    setEstado('cargando');
    setMensaje(null);
    try {
      const resultado = await registrarAsistencia(payload, nombreAlumno);
      setSesion(resultado.sesion); // el estudiante también puede ver listado y exportar
      const ms = finMedicion(inicio.current);
      setMedicion(ms);
      setEstado('listo');
      setMensaje(`Registrado: ${nombreAlumno.trim()}`);
      console.log(ETIQUETA_MEDICION, ms);
    } catch (err) {
      setEstado('error');
      setMensaje(err.message);
    } finally {
      procesando.current = false;
    }
  };

  if (permiso.cargando) {
    return (
      <View style={styles.centrado}>
        <Text style={styles.titulo}>Preparando la cámara…</Text>
        <Text style={styles.cuerpo}>Estamos consultando el estado del permiso en este dispositivo.</Text>
      </View>
    );
  }

  if (permiso.necesitaExplicacion || permiso.pidiendo) {
    return (
      <View style={styles.centrado}>
        <Text style={styles.titulo}>¿Por qué pedimos la cámara?</Text>
        <Text style={styles.cuerpo}>
          La usamos solamente para leer el código QR que muestra el docente. No guardamos
          imágenes ni grabamos video. Si prefieres, puedes escribir el código a mano.
        </Text>
        <Boton texto="Entendido, solicitar cámara" onPress={permiso.solicitar} />
        <Boton texto="Usar código manual" variante="secundario" onPress={() => router.push('/asistentes')} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      <Text style={styles.etiqueta}>TU NOMBRE</Text>
      <TextInput
        style={styles.input}
        value={nombreAlumno}
        onChangeText={setNombreAlumno}
        placeholder="Nombre y apellido"
        autoCapitalize="words"
      />

      {permiso.denegado ? (
        <View style={styles.alternativa}>
          <Text style={styles.titulo}>Sin permiso de cámara</Text>
          <Text style={styles.cuerpo}>
            La app sigue siendo útil: pide al docente el código y escríbelo aquí.
          </Text>
          <TextInput
            style={styles.input}
            value={manual}
            onChangeText={setManual}
            placeholder="ASIST-UTEM|XXXXXX|..."
            autoCapitalize="characters"
          />
          <Boton texto="Registrar con código manual" onPress={() => procesar(manual)} />
          <Boton texto="Abrir ajustes" variante="secundario" onPress={permiso.abrirAjustes} />
        </View>
      ) : (
        <View style={styles.camara}>
          <CameraView
            style={styles.vista}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            onBarcodeScanned={({ data }) => procesar(data)}
          />
          <View style={styles.marco} pointerEvents="none" />
        </View>
      )}

      <EstadoAsync estado={estado} error={mensaje} reintentar={() => setEstado('inactivo')} />
      {estado === 'listo' && mensaje ? <Text style={styles.exito}>{mensaje}</Text> : null}
      {medicion != null ? <Text style={styles.medicion}>Escaneo → registro: {medicion} ms</Text> : null}
      <Boton texto="Ver asistentes en vivo" variante="secundario" onPress={() => router.push('/asistentes')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 20, paddingBottom: 40 },
  centrado: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#F2F7FC' },
  titulo: { fontSize: 22, fontWeight: '900', color: '#0F2740', marginBottom: 10 },
  cuerpo: { fontSize: 15, color: '#4A6A88', lineHeight: 22, marginBottom: 16 },
  etiqueta: { fontSize: 12, fontWeight: '800', color: '#0D63A5', letterSpacing: 1, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#DBE7F3',
    borderRadius: 8,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    minHeight: 50,
    fontSize: 16,
    marginBottom: 10,
  },
  camara: { height: 340, borderRadius: 12, overflow: 'hidden', position: 'relative', marginVertical: 12 },
  vista: { ...StyleSheet.absoluteFillObject },
  marco: {
    position: 'absolute',
    left: '12%',
    right: '12%',
    top: '28%',
    bottom: '28%',
    borderWidth: 3,
    borderColor: '#5EEAD4',
    borderRadius: 12,
  },
  alternativa: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#DBE7F3', borderRadius: 12, padding: 16, marginTop: 10 },
  exito: { fontSize: 16, fontWeight: '800', color: '#15803D', textAlign: 'center' },
  medicion: { fontSize: 13, color: '#5B7997', textAlign: 'center', marginTop: 6 },
});
