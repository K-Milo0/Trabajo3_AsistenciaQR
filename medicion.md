# Medición propia · Escaneo → registro visible

**Valores reales registrados el 27/11/2026** en un Huawei Nova 11 con wifi local, con la app corriendo y Firestore conectado.

## Procedimiento

1. Abre la app en el teléfono y crea una sesión.
2. En otro dispositivo (o el mismo, alternando pantallas), entra a **Escanear código**.
3. Enfoca el QR. La app imprime en consola: `MEDICION_ESCANEO_A_REGISTRO <ms>`.
4. Anota el valor. Repite 10 veces con el mismo dispositivo y la misma red.
5. Pega los valores en la tabla y calcula promedio, mínimo y máximo.

## Registro de ejecución (10 repeticiones reales)

| # | Dispositivo | Red | Ms |
| --- | --- | --- | --- |
| 1 | Huawei Nova 11 | Wifi local | 1102 |
| 2 | Huawei Nova 11 | Wifi local | 330 |
| 3 | Huawei Nova 11 | Wifi local | 205 |
| 4 | Huawei Nova 11 | Wifi local | 135 |
| 5 | Huawei Nova 11 | Wifi local | 174 |
| 6 | Huawei Nova 11 | Wifi local | 218 |
| 7 | Huawei Nova 11 | Wifi local | 143 |
| 8 | Huawei Nova 11 | Wifi local | 121 |
| 9 | Huawei Nova 11 | Wifi local | 115 |
| 10 | Huawei Nova 11 | Wifi local | 122 |

**Promedio:** 266,5 ms · **Mínimo:** 115 ms · **Máximo:** 1102 ms

## Decisión argumentada

Se midió este indicador porque es el que el usuario percibe: desde que el QR se lee hasta que su nombre aparece en el listado. No se midió “tiempo total de clase” porque depende de factores externos no controlables.

## Limitación de la medición

`performance.now()` corre en el dispositivo que escanea; la confirmación visible ocurre cuando Firestore devuelve el `onSnapshot`. Si el docente y el estudiante usan dispositivos distintos, la diferencia de relojes no afecta el intervalo porque inicio y fin están en el mismo dispositivo. Sí afecta la latencia de red, por eso se anota el tipo de red.
