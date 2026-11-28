import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function Boton({ texto, onPress, variante = 'primario', deshabilitado = false }) {
  const estilo = [
    styles.boton,
    variante === 'secundario' && styles.secundario,
    deshabilitado && styles.deshabilitado,
  ];
  return (
    <TouchableOpacity
      style={estilo}
      onPress={onPress}
      disabled={deshabilitado}
      accessibilityRole="button"
      accessibilityLabel={texto}>
      <Text style={[styles.texto, variante === 'secundario' && styles.textoSecundario]}>{texto}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    minHeight: 50, // área táctil mínima
    backgroundColor: '#0D63A5',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginVertical: 6,
  },
  secundario: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#0D63A5' },
  deshabilitado: { opacity: 0.45 },
  texto: { color: '#fff', fontSize: 16, fontWeight: '700' },
  textoSecundario: { color: '#0D63A5' },
});
