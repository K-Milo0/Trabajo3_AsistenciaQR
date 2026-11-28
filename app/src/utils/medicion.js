const ahora = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

/** Se llama en el instante en que onBarcodeScanned entrega el payload. */
export function iniciarMedicion() {
  return ahora();
}

/**
 * Milisegundos entre la lectura del QR y el momento en que la interfaz
 * puede mostrar el nombre del alumno como registrado.
 */
export function finMedicion(inicio) {
  return inicio == null ? null : Math.round(ahora() - inicio);
}

export const ETIQUETA_MEDICION = 'MEDICION_ESCANEO_A_REGISTRO';
