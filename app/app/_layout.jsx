import { Stack } from 'expo-router';
import { SesionProvider } from '../src/context/SesionContext';

export default function RootLayout() {
  return (
    <SesionProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0F2740' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
        }}>
        <Stack.Screen name="index" options={{ title: 'Asistencia QR · UTEM' }} />
        <Stack.Screen name="generar" options={{ title: 'Generar código' }} />
        <Stack.Screen name="escanear" options={{ title: 'Escanear código' }} />
        <Stack.Screen name="asistentes" options={{ title: 'Asistentes en vivo' }} />
        <Stack.Screen name="exportar" options={{ title: 'Exportar registro' }} />
      </Stack>
    </SesionProvider>
  );
}
