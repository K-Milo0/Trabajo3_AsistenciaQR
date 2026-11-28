import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Boton from '../src/components/Boton';
import { useSesion } from '../src/context/SesionContext';

export default function Inicio() {
  const router = useRouter();
  const { sesion } = useSesion();

  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      <Text style={styles.titulo}>Control de asistencia por código QR</Text>
      <Text style={styles.bajada}>
        El docente genera un código con ventana de cinco minutos. Cada estudiante lo escanea
        desde su teléfono y aparece de inmediato en el listado.
      </Text>

      <View style={styles.tarjeta}>
        <Text style={styles.etiqueta}>DOCENTE</Text>
        <Boton texto="Generar código QR" onPress={() => router.push('/generar')} />
        <Boton
          texto="Ver asistentes en vivo"
          variante="secundario"
          onPress={() => router.push('/asistentes')}
        />
        <Boton
          texto="Exportar registro CSV"
          variante="secundario"
          onPress={() => router.push('/exportar')}
        />
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.etiqueta}>ESTUDIANTE</Text>
        <Boton texto="Escanear y marcar asistencia" onPress={() => router.push('/escanear')} />
      </View>

      <Text style={styles.pie}>
        {sesion ? `Sesión activa: ${sesion.id} · ${sesion.curso}` : 'Sin sesión activa en este dispositivo'}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 20, paddingBottom: 40 },
  titulo: { fontSize: 26, fontWeight: '900', color: '#0F2740', marginBottom: 10 },
  bajada: { fontSize: 15, color: '#4A6A88', lineHeight: 22, marginBottom: 18 },
  tarjeta: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DBE7F3',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  etiqueta: { fontSize: 12, fontWeight: '800', color: '#0D63A5', letterSpacing: 1, marginBottom: 6 },
  pie: { textAlign: 'center', color: '#5B7997', fontSize: 13, marginTop: 10 },
});
