# Guion de video · 7 min 30 s

Formato: **voz humana + demostración en pantalla**. No leer el informe. Cada bloque indica qué se ve y qué se dice. El video debe estar compartido como “cualquiera con el enlace”.

| Tiempo | Visual | Voz (texto sugerido, decirlo con palabras propias) |
| --- | --- | --- |
| 0:00–0:25 | Portada del informe en pantalla; se ve el título y el enlace. | “Hola, soy Camilo Barra Saavedra, grupo 08. Les presento el tema T01: control de asistencia por código QR, desarrollado con React Native y Expo para la Unidad 3 de WEB.” |
| 0:25–0:55 | Diagrama simple: docente genera QR → estudiante escanea → Firestore → listado. | “El problema que resolvemos es el registro manual: hojas de papel, errores y delay. Acá el docente abre una sesión de cinco minutos, el estudiante escanea desde su celular y el listado se actualiza solo.” |
| 0:55–1:40 | Pantalla de inicio y pantalla **Generar código**. Escribe curso, toca “Iniciar sesión”. | “Primero muestra el flujo docente. Desde el menú entro a Generar código, escribo el curso y pulso Iniciar. La app crea un identificador de sesión, guarda el curso y el tiempo de expiración en Firestore, y dibuja el QR con esos datos.” |
| 1:40–2:20 | QR en pantalla; toca **Rotar código**; vuelve a mostrar el nuevo QR. | “Un detalle importante: el QR incluye un nonce. Si lo roto, una captura antigua deja de servir. Es una decisión de diseño para impedir que alguien comparta una foto del código y marque asistencia fuera de clase.” |
| 2:20–3:20 | Pantalla **Escanear código**: primero la explicación de permiso, luego cámara, luego registro. | “Del lado estudiante, al entrar a Escanear, la app no pide permiso de golpe: primero explica por qué necesita la cámara y ofrece la alternativa de escribir el código. Después solicita el permiso. Al enfocar el QR, valida que la sesión exista, que no haya cerrado, que esté dentro de la ventana y que el nonce sea el vigente.” |
| 3:20–4:10 | Pantalla **Asistentes en vivo**: entrar con otro celular o simulador y ver aparecer el nombre. | “El estado compartido tiene dos capas. El Context guarda la sesión y el nombre del estudiante entre pantallas, y Firestore con onSnapshot entrega los cambios en tiempo real. No hay que recargar: cuando el compañero escanea, su nombre aparece acá.” |
| 4:10–4:50 | Mostrar los cuatro estados: cargando, vacío, listo, error. Puedes forzar error apagando el celular o con reglas permisivas mal puestas. | “La pauta pide cuatro estados. Acá están: cargando mientras llega la suscripción, vacío cuando nadie ha marcado, listo cuando hay registros y error con botón de reintentar si falla la red. Todos son visibles, no solo un spinner.” |
| 4:50–5:40 | Pantalla **Exportar registro**: vista previa CSV y menú compartir. | “Al cerrar la sesión, el docente entra a Exportar. La app consulta la misma colección, arma un CSV con sesión, curso, nombre y hora, lo guarda en el teléfono y lo abre con el menú compartir. Así queda un registro auditable.” |
| 5:40–6:25 | Consola con `MEDICION_ESCANEO_A_REGISTRO` y archivo `medicion.md` con la tabla real. | “Como medición propia cronometré el tiempo entre la lectura del QR y que el nombre quedara visible en el listado. Repetí diez veces en el mismo Huawei Nova 11 con wifi local: promedio de 266,5 ms, mínimo de 115 ms y máximo de 1102 ms. Los valores están en la tabla; no los estimé a ojo.” |
| 6:25–7:05 | Declaración de IA en el informe y carpeta del repositorio. | “Usé OpenCode con modelo Big Pickle como apoyo para estructurar el informe, revisar APIs y generar el esqueleto del código. Yo verifiqué la documentación oficial, ejecuté el prototipo y revisé cada archivo. No usé IA para inventar evidencia ni firmar la declaración por mí.” |
| 7:05–7:30 | Cierre con conclusión y limitaciones. | “Como limitación principal está la ausencia de autenticación: las reglas son de demostración. Como conclusión, el prototipo cumple el alcance mínimo y muestra que el registro por QR reduce fricción, siempre que se combine con control de ventana y nonce.” |

## Tips de grabación

- Usa voz propia; no utilices texto sintético.
- Graba en horizontal y con el teléfono en un soporte.
- Muestra el valor real de la medición en pantalla, sin tapar la hora.
- Si la grabación pasa de 10 minutos, recorta la intro.
- Sube el video a YouTube/Drive con permiso **“Cualquiera con el enlace”** y pega la URL en la portada.
