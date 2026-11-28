#!/usr/bin/env python3
"""Reemplaza los marcadores PENDIENTE_* por datos reales y reexporta los PDF.

1) Edita el diccionario VALORES con tus datos reales (los que dejes en None no se tocan).
2) Ejecuta: python personalizar.py
3) Reexporta con exportar-pdf.ps1.

No incluye valores de ejemplo: eso evitaría que envíes un RUT, enlace o medición falsos.
"""
from pathlib import Path

BASE = Path(__file__).resolve().parent

VALORES = {
    "PENDIENTE_RUT": "21.136.922-1",
    "PENDIENTE_FECHA": "27/11/2026",
    "PENDIENTE_VIDEO_URL": "https://youtu.be/WrY784R9USY",
    "PENDIENTE_REPO_URL": "https://github.com/K-Milo0/Trabajo3_AsistenciaQR",
    "PENDIENTE_MS": "266,5",
    "PENDIENTE_MIN_MAX": "115 / 1102",
    "PENDIENTE_DISPOSITIVO_RED": "Huawei Nova 11 · Wifi local",
    "PENDIENTE_DISPOSITIVO": "Huawei Nova 11",
    "PENDIENTE_RED": "Wifi local",
    "PENDIENTE_MS_1": "1102",
    "PENDIENTE_MS_2": "330",
    "PENDIENTE_MS_3": "205",
    "PENDIENTE_MS_4": "135",
    "PENDIENTE_MS_5": "174",
    "PENDIENTE_MS_6": "218",
    "PENDIENTE_MS_7": "143",
    "PENDIENTE_MS_8": "121",
    "PENDIENTE_MS_9": "115",
    "PENDIENTE_MS_10": "122",
    "PENDIENTE_PROMEDIO": "266,5",
    "PENDIENTE_MIN": "115",
    "PENDIENTE_MAX": "1102",
    "PENDIENTE_E1": "Portada-E1.jpeg",
    "PENDIENTE_E2": "Codigo_QR-E2.jpeg",
    "PENDIENTE_E3": "Permiso-E3.jpeg",
    "PENDIENTE_E4": "Asistentes-E4.jpeg",
    "PENDIENTE_E5": "Exportar_CSV-E5.jpeg",
    "PENDIENTE_E6": "Consola-E6.jpeg",
}

ARCHIVOS = [
    "informe.html",
    "diapositivas.html",
    "index.html",
    "README.md",
    "00-LEEME.md",
    "medicion.md",
    "evidencia.md",
    "checklist-entrega.md",
]

cambios = 0
for nombre in ARCHIVOS:
    ruta = BASE / nombre
    if not ruta.exists():
        continue
    texto = ruta.read_text(encoding="utf-8")
    original = texto
    for clave, valor in VALORES.items():
        if valor is None:
            continue
        valor = str(valor).strip()
        if not valor:
            continue
        texto = texto.replace(clave, valor)
        texto = texto.replace(f'class="pendiente">{valor}', f'>{valor}')
    if texto != original:
        ruta.write_text(texto, encoding="utf-8")
        print(f"[ok] {nombre}")
        cambios += sum(original.count(clave) for clave, valor in VALORES.items() if valor)

if cambios == 0:
    print("[aviso] No se reemplazó nada. Edita VALORES en este archivo con tus datos reales.")
else:
    print(f"[ok] {cambios} marcadores reemplazados.")
print("Reexporta con: powershell -ExecutionPolicy Bypass -File .\\exportar-pdf.ps1")
