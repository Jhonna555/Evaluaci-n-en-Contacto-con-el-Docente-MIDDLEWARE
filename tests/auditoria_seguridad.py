
"""
Auditoría de seguridad del Proyecto Final.
Comprueba los archivos candidatos a ser versionados
sin mostrar los valores de las credenciales.
"""

from pathlib import Path
import subprocess
import sys

from dotenv import dotenv_values


RAIZ = Path(__file__).resolve().parents[1]

config = dotenv_values(RAIZ / ".env")

variables_sensibles = [
    "SMTP_PASSWORD",
    "SMTP_USER",
    "OPENWEATHER_API_KEY",
    "FTP_PASSWORD",
    "SECRET_KEY",
]

secretos = {
    nombre: config.get(nombre)
    for nombre in variables_sensibles
    if config.get(nombre)
}

resultado = subprocess.run(
    [
        "git",
        "ls-files",
        "--cached",
        "--others",
        "--exclude-standard",
        "-z",
    ],
    cwd=RAIZ,
    capture_output=True,
    check=True,
)

archivos = set(
    resultado.stdout.decode("utf-8").split("\0")
)

extensiones = {
    ".py", ".html", ".css", ".js",
    ".sql", ".md", ".txt", ".json",
    ".xml", ".svg", ".example",
    ".ini", ".yml", ".yaml",
}

hallazgos = []
revisados = 0

print("=" * 55)
print("AUDITORIA DE SEGURIDAD - SANTA CLARA GARDENS")
print("=" * 55)

for archivo in sorted(archivos):

    if not archivo:
        continue

    ruta = RAIZ / archivo

    if not ruta.is_file():
        continue

    if ruta.suffix.lower() not in extensiones:
        continue

    contenido = ruta.read_text(
        encoding="utf-8",
        errors="replace"
    )

    revisados += 1

    for nombre, valor in secretos.items():

        if valor in contenido:
            hallazgos.append((archivo, nombre))

print(f"Archivos de texto revisados: {revisados}")

if hallazgos:

    print("\nADVERTENCIA: posibles datos sensibles encontrados.")

    for archivo, variable in hallazgos:
        print(f"Archivo: {archivo} | Variable: {variable}")

    print("\nRESULTADO: REVISION NECESARIA")
    sys.exit(1)

else:

    print("No se detectaron coincidencias de credenciales.")
    print("RESULTADO: AUDITORIA SATISFACTORIA")
    sys.exit(0)
