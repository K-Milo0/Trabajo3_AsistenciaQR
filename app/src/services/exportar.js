import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

function celda(valor) {
  const texto = String(valor ?? '');
  return /[;"\n]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto;
}

function fecha(ms) {
  if (!ms) return '';
  return new Date(ms).toISOString();
}

export function construirCsv(sesion, asistentes) {
  const lineas = [
    'sesion;curso;nombre;registrado_en',
    ...asistentes.map((a) =>
      [celda(sesion.id), celda(sesion.curso), celda(a.nombre), celda(fecha(a.registradoEn))].join(';')
    ),
  ];
  // BOM para que Excel en español abra el CSV con tildes correctamente.
  return '\uFEFF' + lineas.join('\r\n') + '\r\n';
}

export async function exportarCsv(sesion, asistentes) {
  const nombre = `asistencia-${sesion.id}.csv`;
  const archivo = new File(Paths.document, nombre);
  if (!archivo.exists) archivo.create();
  await archivo.write(construirCsv(sesion, asistentes));

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(archivo.uri, {
      mimeType: 'text/csv',
      dialogTitle: 'Exportar registro de asistencia',
    });
  }
  return archivo.uri;
}
