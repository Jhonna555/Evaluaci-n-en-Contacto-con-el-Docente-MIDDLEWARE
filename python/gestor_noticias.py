
# =========================================================
# SANTA CLARA GARDENS
# PROYECTO FINAL - MIDDLEWARE
# Autor: Jhonnatan Salazar
# Gestor de noticias publicadas
# =========================================================

from contextlib import closing
from datetime import datetime
from zoneinfo import ZoneInfo

from python.conexion import obtener_conexion


def obtener_noticias():
    """
    Recupera las noticias publicadas de Santa Clara Gardens
    desde SQL Server.
    """

    fecha_actual = datetime.now(
        ZoneInfo("America/Guayaquil")
    ).date()

    consulta = """
        SELECT
            id_noticia AS id,
            titulo,
            contenido,
            fecha_publicacion,
            imagen
        FROM dbo.noticia
        WHERE publicada = 1
          AND id_empresa = ?
          AND fecha_publicacion <= ?
        ORDER BY fecha_publicacion DESC,
                 id_noticia DESC;
    """

    with closing(obtener_conexion()) as conexion:

        with closing(conexion.cursor()) as cursor:

            cursor.execute(
                consulta,
                1,
                fecha_actual
            )

            columnas = [
                columna[0]
                for columna in cursor.description
            ]

            noticias = [
                dict(zip(columnas, fila))
                for fila in cursor.fetchall()
            ]

    # Convertir fechas al formato ISO para JSON.

    for noticia in noticias:

        noticia["fecha_publicacion"] = (
            noticia["fecha_publicacion"].isoformat()
        )

    return noticias
