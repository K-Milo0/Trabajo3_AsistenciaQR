import { useCameraPermissions } from 'expo-camera';
import { Linking } from 'react-native';
import { useState } from 'react';

/**
 * Permiso pedido en contexto: primero explicamos, después solicitamos.
 * Si el usuario rechaza y no se puede volver a preguntar, ofrecemos Ajustes
 * y la pantalla de escaneo mantiene la ruta alternativa de código manual.
 */
export function usePermisoCamara() {
  const [permiso, pedirPermiso] = useCameraPermissions({ request: false });
  const [explicado, setExplicado] = useState(false);
  const [pidiendo, setPidiendo] = useState(false);

  const cargando = !permiso;
  const necesitaExplicacion = !permiso?.granted && !explicado && Boolean(permiso);
  const denegado = Boolean(permiso) && !permiso.granted && explicado;

  const solicitar = async () => {
    setExplicado(true);
    setPidiendo(true);
    try {
      await pedirPermiso();
    } finally {
      setPidiendo(false);
    }
  };

  const abrirAjustes = () => Linking.openSettings();

  return { permiso, cargando, necesitaExplicacion, denegado, pidiendo, solicitar, abrirAjustes };
}
