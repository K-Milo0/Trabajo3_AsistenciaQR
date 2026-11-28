import { StyleSheet, Text, View } from 'react-native';
import Boton from './Boton';

/** Los cuatro estados que la pauta pide demostrar, siempre visibles en la interfaz. */
export default function EstadoAsync({ estado, error, reintentar }) {
  if (estado === 'cargando') {
    return (
      <View style={[styles.caja, styles.cargando]} accessible accessibilityLiveRegion="polite">
        <Text style={styles.texto}>Cargando…</Text>
      </View>
    );
  }
  if (estado === 'vacio') {
    return (
      <View style={styles.caja}>
        <Text style={styles.texto}>Todavía no hay registros.</Text>
        <Text style={styles.nota}>Escanea el código para aparecer en el listado.</Text>
      </View>
    );
  }
  if (estado === 'error') {
    return (
      <View style={[styles.caja, styles.error]}>
        <Text style={styles.texto}>No se pudo completar la operación.</Text>
        <Text style={styles.nota}>{error || 'Error desconocido'}</Text>
        {reintentar ? <Boton texto="Reintentar" variante="secundario" onPress={reintentar} /> : null}
      </View>
    );
  }
  if (estado === 'listo') {
    return (
      <View style={[styles.caja, styles.ok]}>
        <Text style={styles.texto}>Asistencia registrada.</Text>
      </View>
    );
  }
  return null; // estado inactivo
}

const styles = StyleSheet.create({
  caja: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DBE7F3',
    backgroundColor: '#F2F7FC',
    padding: 14,
    marginVertical: 10,
  },
  cargando: { backgroundColor: '#EAF4FD' },
  ok: { backgroundColor: '#F0FDF4', borderColor: '#16A34A' },
  error: { backgroundColor: '#FFF1F2', borderColor: '#E11D48' },
  texto: { fontSize: 15, fontWeight: '700', color: '#0F2740' },
  nota: { fontSize: 13, color: '#5B7997', marginTop: 4 },
});
