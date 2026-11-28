import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Boton from '../src/components/Boton';
import EstadoAsync from '../src/components/EstadoAsync';
import { useSesion } from '../src/context/SesionContext';
import { obtenerAsistentes } from '../src/services/asistencia';
import { construirCsv, exportarCsv } from '../src/services/exportar';

export default function Exportar() {
  const router = useRouter();
  const { sesion } = useSesion();
  const [estado, setEstado] = useState(sesion ? 'inactivo' : 'error');
  const [error, setError] = useState(sesion ? null : 'Primero crea una sesión desde “Generar código”.');
  const [asistentes, setAsistentes] = useState([]);
  const [vista, setVista] = useState('');

  const preparar = async () => {
    if (!sesion) return;
    setEstado('cargando');
    setError(null);
    try {
      const lista = await obtenerAsistentes(sesion.id);
      setAsistentes(lista);
      setVista(construirCsv(sesion, lista).replace(/^\uFEFF/, ''));
      setEstado(lista.length ? 'listo' : 'vacio');
    } catch (err) {
      setError(err.message);
      setEstado('error');
    }
  };

  const compartir = async () => {
    if (!sesion || !asistentes.length) return;
    setEstado('cargando');
    try {
      await exportarCsv(sesion, asistentes);
      setEstado('listo');
    } catch (err) {
      setError(err.message);
      setEstado('error');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      <Text style={styles.titulo}>Exportar registro de la sesión</Text>
      <Text style={styles.bajada}>
        El archivo CSV se guarda en el teléfono y se abre con el menú compartir de Android/iOS.
      </Text>

      <Boton texto="Cargar registro" onPress={preparar} deshabilitado={!sesion} />
      <EstadoAsync estado={estado} error={error} reintentar={preparar} />

      {vista ? (
        <View style={styles.tabla}>
          <Text style={styles.tituloTabla}>Vista previa (CSV)</Text>
          <Text style={styles.csv} selectable>{vista}</Text>
          <Boton texto="Compartir / guardar CSV" onPress={compartir} />
        </View>
      ) : null}

      <Boton texto="Volver al inicio" variante="secundario" onPress={() => router.push('/')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 20, paddingBottom: 40 },
  titulo: { fontSize: 24, fontWeight: '900', color: '#0F2740', marginBottom: 6 },
  bajada: { fontSize: 14, color: '#5B7997', lineHeight: 20, marginBottom: 14 },
  tabla: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#DBE7F3', borderRadius: 12, padding: 14, marginTop: 12 },
  tituloTabla: { fontSize: 15, fontWeight: '800', color: '#0D63A5', marginBottom: 8 },
  csv: { fontFamily: 'monospace', fontSize: 11, color: '#334E68', lineHeight: 17 },
});
