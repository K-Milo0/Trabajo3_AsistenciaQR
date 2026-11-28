# Asistencia QR · UTEM (Expo / React Native)

Prototipo funcional del tema **T01 Control de asistencia por código QR**. Incluye las cuatro pantallas exigidas por la pauta:

1. **Generar código** (`app/generar.jsx`): crea una sesión de 5 minutos, dibuja el QR y permite rotar el nonce.
2. **Escanear código** (`app/app/escanear.jsx` — ruta `/escanear`): pide la cámara en contexto, lee el QR, valida sesión/ventana/nonce y registra al estudiante.
3. **Asistentes en vivo** (`app/asistentes.jsx`): suscripción `onSnapshot` a Firestore con-estado compartido.
4. **Exportar registro** (`app/exportar.jsx`): lee la sesión, muestra vista previa CSV y lo guarda/comparte desde el teléfono.

La navegación usa **Expo Router** (`app/_layout.jsx`) y el estado compartido usa **Context + `useContext`** (`src/context/SesionContext.jsx`).

## Requisitos

- Node.js 22.13 o superior (Expo 58 avisa con 22.11; el empaquetado igual terminó correctamente en las pruebas).
- Expo SDK 58 (`expo@~58.0.26`).
- Cuenta Firebase con un proyecto Firestore.
- Teléfono con Expo Go (o build nativo) para la evidencia real.

## Puesta en marcha

```bash
cd app
npm install
copy .env.example .env.local
# edita .env.local con los valores de Firebase > Configuración del proyecto > SDK setup
npx expo start
```

En el teléfono, escanea el QR de Metro con la app Expo Go. La cámara se solicita recién cuando entras a **Escanear código** y aceptas la explicación.

## Reglas de Firestore

Sube `firestore.rules` desde la consola (Firestore Database > Rules) o con Firebase CLI:

```bash
firebase deploy --only firestore:rules
```

Son reglas de demostración: lectura pública y creación acotada. **No son aptas para producción**; requieren Authentication.

## Estructura de Firestore

```
sesiones/{idSesion}                  { curso, estado, nonce, expiraEpoch, inicio }
sesiones/{idSesion}/asistentes/{clave} { nombre, nonce, registradoEn }
```

`clave` combina el nonce y el nombre normalizado, lo que evita duplicados al escanear dos veces el mismo QR.

## Los cuatro estados de carga

El componente `src/components/EstadoAsync.jsx` muestra siempre: `cargando`, `vacio`, `listo` y `error`. Se usa en generación, escaneo, listado y exportación.

## Medición propia

`src/utils/medicion.js` registra `MEDICION_ESCANEO_A_REGISTRO` en la consola: milisegundos entre `onBarcodeScanned` y la confirmación visible. Repite 10 veces en el mismo teléfono y anota los valores en `../medicion.md`.

## Limitaciones

- Sin Firebase Authentication: cualquiera con las reglas de demo puede escribir.
- La ventana de 5 minutos se valida con la hora del servidor guardada en `expiraEpoch`, pero el QR se genera en el dispositivo docente.
- El CSV se exporta al dispositivo; no se envía por correo automáticamente.
- Expo Go no permite ciertos plugins nativos personalizados; para una app definitiva se recomienda `npx expo prebuild`.

## Solución de problemas

| Síntoma | Causa probable | Acción |
| --- | --- | --- |
| “Faltan las variables de Firebase” | `.env.local` no existe o está vacío | Copiar `.env.example` y reiniciar Expo con `npx expo start -c` |
| Permiso denegado y no vuelve a preguntar | El usuario marcó “No volver a preguntar” | Usar el código manual o abrir Ajustes desde la pantalla |
| El listado queda en “cargando” | Reglas de Firestore o red | Revisar consola de Firebase y conexión del teléfono |
| El QR escaneado dice “código no válido” | Se rotó el código | Pedir al docente que muestre el QR actual |
