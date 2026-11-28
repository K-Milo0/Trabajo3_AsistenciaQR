# 00 · LEEME antes de entregar

Este paquete ya contiene datos reales de evidencia, medición, RUT, fecha, video y repositorio. No hay capturas, cifras ni enlaces inventados.

## 1. Qué ya está listo

- Código Expo/React Native con cuatro pantallas, estado compartido, permiso en contexto y cuatro estados de carga.
- Informe con índice, introducción, 5 páginas de desarrollo, conclusión, declaración de IA y bibliografía APA 7.
- RUT `21.136.922-1`, fecha `27/11/2026` y grupo `08` aplicados en informe y diapositivas.
- Seis capturas JPEG integradas en `evidencia.md` y en la Figura 4 del informe.
- Medición real de 10 repeticiones: promedio 266,5 ms, mínimo 115 ms, máximo 1102 ms, Huawei Nova 11 con wifi local.
- Diapositivas y guion hablado de 7–8 minutos con la medición real.
- Video integrado en la portada: https://youtu.be/WrY784R9USY.
- Repositorio integrado en la portada: https://github.com/K-Milo0/Trabajo3_AsistenciaQR.
- Checklist y scripts de exportación/personalización.

## 2. Qué debes hacer tú

| # | Tarea | Dónde |
| --- | --- | --- |
| 1 | Confirmar que las claves de Firebase están en `app/.env.local` y que `app/firestore.rules` está publicado | consola Firebase |
| 2 | Verificar que el video tenga acceso “cualquiera con el enlace” abriendo el link en incógnito | https://youtu.be/WrY784R9USY |
| 3 | Confirmar que el repositorio público contiene el commit final | https://github.com/K-Milo0/Trabajo3_AsistenciaQR |
| 4 | Reexportar los PDF solo si cambias algún enlace | `exportar-pdf.ps1` |
| 5 | Enviar el único PDF al correo y asunto indicados | `informe.pdf` |

La evidencia, la medición, el RUT, la fecha, el video y el repositorio ya están completados; no vuelvas a reemplazarlos.

## 3. Si necesitas cambiar algún enlace

Edita la sección `VALORES` de `personalizar.py` y ejecuta:

```bash
python personalizar.py
powershell -ExecutionPolicy Bypass -File .\exportar-pdf.ps1 -Html informe.html -Pdf informe.pdf -ExpectedPages 11
powershell -ExecutionPolicy Bypass -File .\exportar-pdf.ps1 -Html diapositivas.html -Pdf diapositivas.pdf -ExpectedPages 9 -MinBytes 20000
```

El script busca cadenas `PENDIENTE_*` y las cambia por tus valores reales. Ya no quedan marcadores: RUT, fecha, medición, video y repositorio están cargados en `personalizar.py`. Úsalo solo si reemplazas alguno de esos datos.

## 4. Orden de exportación

El informe tiene **11 páginas A4**: portada, índice, introducción, 5 de desarrollo, conclusión, IA y bibliografía. La numeración empieza en la introducción (página 1) y termina en la bibliografía (página 9). Las páginas formales no cuentan para el límite de 5 de desarrollo.

## 5. Envío

- **Para:** c.munozs@utem.cl
- **Asunto exacto:** `[WEB] U3 - Camilo Barra Saavedra`
- **Adjuntos:** solo `informe.pdf` (un único PDF). El video y el repositorio deben quedar como enlaces clickeables en la portada.

## 6. Recordatorio de honestidad

La declaración de IA nombra a **OpenCode / Big Pickle** como herramienta de apoyo. No cambies esa sección por “no usé IA”. La verificación documentada fue revisión de documentación oficial Expo/Firebase/React, ejecución local de comandos y revisión manual del caudal de datos. La voz del video debe ser humana, no sintética.
