# Evidencia real desde teléfono

**Evidencia capturada desde teléfono real el 27 de noviembre de 2026.** Los archivos JPEG están en esta misma carpeta y se muestran abajo con sintaxis Markdown `![texto alternativo](archivo.jpeg)`.

| Evidencia | Qué debe mostrarse | Imagen incrustada |
| --- | --- | --- |
| E1 | Portada de la app con la sesión activa | ![E1 - Portada de la app](Portada-E1.jpeg) |
| E2 | Pantalla **Generar código** con QR visible y contador | ![E2 - Generación del QR](Codigo_QR-E2.jpeg) |
| E3 | Pantalla **Escanear código** con explicación de permiso y cámara activa | ![E3 - Permiso de cámara](Permiso-E3.jpeg) |
| E4 | Pantalla **Asistentes en vivo** con al menos un nombre | ![E4 - Listado en vivo](Asistentes-E4.jpeg) |
| E5 | Pantalla **Exportar registro** con CSV y menú compartir | ![E5 - Exportación CSV](Exportar_CSV-E5.jpeg) |
| E6 | Consola con `MEDICION_ESCANEO_A_REGISTRO` | ![E6 - Medición en consola](Consola-E6.jpeg) |

> Nota: los mismos archivos E2 y E4 se insertaron en la **Figura 4** del `informe.html` para que la evidencia aparezca también en el PDF final.

## Cómo capturar en Android

- Captura: mantén presionados *Encendido* + *Bajar volumen*.
- Consola: `npx react-native log-android` o la pestaña Console de Expo DevTools.
- Graba fragmento del video con el teléfono en horizontal para el minuto 3:20 del guion.

## Cómo capturar en iOS

- Captura: *Subir volumen* + *Encendido* / *Side button*.
- Consola: abre Xcode > Devices and Simulators > tu iPhone > Console, o usa Expo DevTools.

## Reglas

- No uses capturas del emulador como “evidencia de teléfono real”.
- No edites la hora ni el nombre para simular una medición.
- Si un permiso fue denegado, muéstralo también: eso fortalece la explicación del flujo alternativo.
