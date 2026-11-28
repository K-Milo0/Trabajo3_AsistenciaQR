import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Boton from '../src/components/Boton';
import EstadoAsync from '../src/components/EstadoAsync';
import { useAsistentes } from '../src/hooks/useAsistentes';
import { useSesion } from '../src/context/SesionContext';

function hora(ms) {
  if (!ms) return '—';
  try {
    return new Date(ms).toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  } catch {
    return '—';
  }
}

export default function Asistentes() {
  const router = useRouter();
  const { sesion } = useSesion();
  const { estado, asistentes, error } = useAsistentes(sesion?.id);

  return (
    <View style={styles.contenido}>
      <Text style={styles.titulo}>Asistentes en vivo</Text>
      <Text style={styles.subtitulo}>
        {sesion ? `Sesión ${sesion.id} · ${sesion.curso}` : 'Aún no hay una sesión creada en este dispositivo.'}
      </Text>

      <EstadoAsync
        estado={estado}
        error={error}
        reintentar={() => router.replace('/asistentes')}
      />

      {estado === 'listo' ? (
        <View style={styles.resumen}>
          <Text style={styles.total}>{asistentes.length} asistente(s)</Text>
          <Text style={styles.actualizacion}>Actualización en tiempo real activa</Text>
        </View>
      ) : null}

      <FlatList
        data={asistentes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item, index }) => (
          <View style={styles.fila}>
            <Text style={styles.numero}>{String(index + 1).padStart(2, '0')}</Text>
            <View style={styles.datos}>
              <Text style={styles.nombre}>{item.nombre}</Text>
              <Text style={styles.hora}>{hora(item.registradoEn?.toMillis?.() ?? item.registradoEn)}</Text>
            </View>
            <Text style={styles.check}>✓</Text>
          </View>
        )}
        ListEmptyComponent={
          estado === 'vacio' ? <Text style={styles.vacio}>El listado aparecerá acá al escanear.</Text> : null
        }
      />

      <Boton texto="Exportar registro CSV" onPress={() => router.push('/exportar')} />
      <Boton texto="Volver al inicio" variante="secundario" onPress={() => router.push('/')} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenido: { flex: 1, padding: 18, paddingTop: 20, backgroundColor: '#F2F7FC' },
  titulo: { fontSize: 24, fontWeight: '900', color: '#0F2740', marginBottom: 4 },
  subtitulo: { fontSize: 14, color: '#5B7997', marginBottom: 12 },
  resumen: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, marginBottom: 6 },
  total: { fontSize: 16, fontWeight: '800', color: '#0D63A5' },
  actualizacion: { fontSize: 12, color: '#15803D' },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DBE7F3',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  numero: { fontSize: 13, fontWeight: '800', color: '#9AB0C4', width: 30 },
  datos: { flex: 1 },
  nombre: { fontSize: 16, fontWeight: '700', color: '#0F2740' },
  hora: { fontSize: 12, color: '#7A8896', marginTop: 2 },
  check: { fontSize: 20, color: '#16A34A' },
  vacio: { textAlign: 'center', color: '#7A8896', marginVertical: 30, fontSize: 14 },
});
