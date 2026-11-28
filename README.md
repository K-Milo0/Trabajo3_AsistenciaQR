# T01 · Control de asistencia por código QR

Paquete de entrega para la Unidad 3 de **WEB**, grupo **08**. Contiene informe en PDF, código ejecutable, diapositivas, guion de video, checklist, evidencia real, medición y scripts.

## Estado del paquete

| Pieza | Archivo | Estado |
| --- | --- | --- |
| Informe escrito | `informe.pdf` / `informe.html` | Listo; RUT, fecha, grupo, evidencia y medición aplicados |
| Código ejecutable | `app/` | Listo; requiere credenciales Firebase |
| Diapositivas | `diapositivas.pdf` / `diapositivas.html` | Listas con medición real |
| Guion de video | `guion-video.md` | Listo con valores reales de la medición |
| Checklist | `checklist-entrega.md` | Preparado |
| Evidencia real en teléfono | `evidencia.md` | **Listo:** 6 JPEG integrados y Figura 4 del informe |
| Medición propia | `medicion.md` | **Listo:** 10 repeticiones, promedio 266,5 ms |
| RUT y fecha | Declaración de IA y portada | **Listos:** 21.136.922-1 · 27/11/2026 |
| Enlace del video | portada del informe | **Pendiente:** debes grabarlo y compartirlo |
| Enlace del repositorio | portada del informe | **Pendiente:** debes subir `app/` y copiar la URL |

## Datos de la entrega

- **Asignatura:** WEB · Unidad 3 · Grupo 08
- **Integrante:** Camilo Barra Saavedra · RUT `21.136.922-1`
- **Tema:** T01 Control de asistencia por código QR
- **Fecha de entrega:** viernes 27 de noviembre de 2026, 23:59
- **Correo:** c.munozs@utem.cl
- **Asunto:** `[WEB] U3 - Camilo Barra Saavedra`

## Decisión técnica principal

Se eligió **React Native + Expo** por ser el stack trabajado en la unidad y porque expone `CameraView` con escáner de códigos de barras QR. El estado compartido se resolvió con **Context API** para la sesión local y **Firestore `onSnapshot`** para el listado en tiempo real. La alternativa considerada fue cámara nativa + WebSocket, descartada por mayor costo de implementación y menor trazabilidad en la demo.

La medición propia es `Escaneo → registro visible`: 10 repeticiones en Huawei Nova 11 con wifi local. Promedio **266,5 ms**, mínimo **115 ms**, máximo **1102 ms**. Detalle y valores individuales en `medicion.md`.

## Uso rápido

1. Leer `00-LEEME.md`.
2. Configurar `app/.env.local` desde `app/.env.example`.
3. Ejecutar `cd app && npm install && npx expo start`.
4. Probar en teléfono; la evidencia y la medición ya están documentadas.
5. Subir `app/` a un repositorio público y pegar la URL en la portada.
6. Grabar el video (5–10 min) con voz humana y subirlo con acceso “cualquiera con el enlace”.
7. Reemplazar los dos enlaces pendientes en `informe.html` y `diapositivas.html` con `personalizar.py` o a mano.
8. Reexportar los PDF con `exportar-pdf.ps1`.

## Advertencia sobre datos inventados

Este paquete **no inventa** capturas, mediciones ni enlaces. Capturas, RUT, fecha y medición fueron proporcionados y ya están integrados. Los únicos marcadores que faltan son `PENDIENTE_VIDEO_URL` y `PENDIENTE_REPO_URL`: no los envíes sin completarlos, porque la rúbrica exige ambos enlaces en la portada.
