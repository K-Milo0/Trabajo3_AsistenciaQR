import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import Boton from '../src/components/Boton';
import EstadoAsync from '../src/components/EstadoAsync';
import { useSesion } from '../src/context/SesionContext';
import { firebaseListo } from '../src/services/firebase';
import { construirPayload, crearSesion, rotarSesion } from '../src/services/asistencia';

export default function Generar() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { sesion, setSesion } = useSesion();
  const [curso, setCurso] = useState('WEB · Unidad 3');
  const [estado, setEstado] = useState(sesion ? 'listo' : 'inactivo');
  const [error, setError] = useState(null);
  const [restante, setRestante] = useState(0);

  useEffect(() => {
    if (!sesion) return undefined;
    const actualizar = () => setRestante(Math.max(0, Math.ceil((sesion.expira - Date.now()) / 1000)));
    actualizar();
    const id = setInterval(actualizar, 1000);
    return () => clearInterval(id); // limpieza del temporizador al salir
  }, [sesion]);

  const iniciar = async () => {
    setEstado('cargando');
    setError(null);
    try {
      const nueva = await crearSesion(curso);
      setSesion(nueva);
      setEstado('listo');
    } catch (err) {
      setError(err.message);
      setEstado('error');
    }
  };

  const rotar = async () => {
    if (!sesion) return;
    try {
      setSesion(await rotarSesion(sesion));
    } catch (err) {
      setError(err.message);
      setEstado('error');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      {!firebaseListo ? (
        <View style={styles.aviso}>
          <Text style={styles.avisoTexto}>
            Configura el archivo .env.local con los datos de Firebase antes de iniciar la sesión.
          </Text>
        </View>
      ) : null}

      <Text style={styles.etiqueta}>CURSO O ASIGNATURA</Text>
      <TextInput style={styles.input} value={curso} onChangeText={setCurso} placeholder="WEB · Unidad 3" />

      <Boton texto="Iniciar sesión de 5 minutos" onPress={iniciar} />

      <EstadoAsync estado={estado} error={error} reintentar={iniciar} />

      {sesion && estado === 'listo' ? (
        <View style={styles.qrBox}>
          <Text style={styles.sesion}>Sesión {sesion.id} · {sesion.curso}</Text>
          <QRCode
            value={construirPayload(sesion)}
            size={Math.min(width - 96, 300)}
            color="#0F2740"
            backgroundColor="#FFFFFF"
          />
          <Text style={styles.reloj}>Válida por {restante} s</Text>
          <Text style={styles.nota}>
            El código cambia cada vez que se rota: una captura antigua no sirve para marcar.
          </Text>
          <Boton texto="Rotar código" variante="secundario" onPress={rotar} />
          <Boton texto="Ver asistentes en vivo" onPress={() => router.push('/asistentes')} />
          <Boton texto="Exportar registro CSV" variante="secundario" onPress={() => router.push('/exportar')} />
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 20, paddingBottom: 40 },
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
  aviso: { backgroundColor: '#FFF7ED', borderLeftWidth: 4, borderLeftColor: '#F59E0B', padding: 12, borderRadius: 8, marginBottom: 12 },
  avisoTexto: { color: '#92400E', fontSize: 14, lineHeight: 20 },
  qrBox: { alignItems: 'center', marginTop: 16, padding: 16, borderWidth: 1, borderColor: '#DBE7F3', borderRadius: 12, backgroundColor: '#fff' },
  sesion: { fontSize: 15, fontWeight: '700', color: '#0F2740', marginBottom: 12 },
  reloj: { fontSize: 20, fontWeight: '900', color: '#0D63A5', marginTop: 12 },
  nota: { fontSize: 13, color: '#5B7997', textAlign: 'center', lineHeight: 19, marginTop: 6 },
});
