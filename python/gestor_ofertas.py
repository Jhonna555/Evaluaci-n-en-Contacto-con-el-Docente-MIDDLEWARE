
# =========================================================
# SANTA CLARA GARDENS
# PROYECTO FINAL - PROGRAMACION DE MIDDLEWARE
# Autor: Jhonnatan Salazar
# Gestor de ofertas vigentes
# =========================================================

from contextlib import closing
from datetime import datetime
from zoneinfo import ZoneInfo

from python.conexion import obtener_conexion


def obtener_ofertas():
    """
    Recupera las ofertas activas cuya fecha de vigencia
    incluye el dia actual en Ecuador.
    """

    fecha_actual = datetime.now(
        ZoneInfo("America/Guayaquil")
    ).date()

    consulta = """
        SELECT
            o.id_oferta AS id,
            o.titulo,
            p.nombre AS producto,
            o.descripcion,
            p.imagen,
            o.fecha_inicio,
            o.fecha_fin
        FROM dbo.oferta AS o
        INNER JOIN dbo.producto AS p
            ON o.id_producto = p.id_producto
        WHERE o.activa = 1
          AND p.disponible = 1
          AND p.id_empresa = ?
          AND ? BETWEEN o.fecha_inicio AND o.fecha_fin
        ORDER BY o.id_oferta;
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

            ofertas = [
                dict(zip(columnas, fila))
                for fila in cursor.fetchall()
            ]

    # Convertir fechas SQL al formato ISO para JSON.
    for oferta in ofertas:

        oferta["fecha_inicio"] = (
            oferta["fecha_inicio"].isoformat()
        )

        oferta["fecha_fin"] = (
            oferta["fecha_fin"].isoformat()
        )

    return ofertas
