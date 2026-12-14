
/* =========================================================
   PROYECTO FINAL - MIDDLEWARE
   PRUEBAS DE BASE DE DATOS
   Autor: Jhonnatan Salazar
========================================================= */

USE ta1_santa_clara;
GO

/* PRUEBA 1: PRODUCTOS DISPONIBLES */

SELECT
    p.id_producto,
    p.nombre AS Producto,
    c.nombre AS Categoria,
    p.descripcion,
    p.imagen,
    p.disponible
FROM dbo.producto AS p
INNER JOIN dbo.categoria AS c
    ON p.id_categoria = c.id_categoria
WHERE p.disponible = 1
ORDER BY p.nombre;

GO

/* PRUEBA 2: OFERTAS VIGENTES */

SELECT
    o.id_oferta,
    o.titulo AS Oferta,
    p.nombre AS Producto,
    o.descripcion,
    p.imagen,
    o.fecha_inicio,
    o.fecha_fin,
    o.activa
FROM dbo.oferta AS o
INNER JOIN dbo.producto AS p
    ON o.id_producto = p.id_producto
WHERE o.activa = 1
  AND p.disponible = 1
  AND CAST(GETDATE() AS DATE)
      BETWEEN o.fecha_inicio AND o.fecha_fin
ORDER BY o.id_oferta;

GO

/* PRUEBA 3: NOTICIAS PUBLICADAS */

SELECT *
FROM dbo.noticia
WHERE publicada = 1
ORDER BY id_noticia DESC;

GO

/* PRUEBA 4: ESTRUCTURA DE LA TABLA NOTICIA */

SELECT
    COLUMN_NAME AS Campo,
    DATA_TYPE AS TipoDato,
    CHARACTER_MAXIMUM_LENGTH AS Longitud,
    IS_NULLABLE AS PermiteNulos
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = 'dbo'
  AND TABLE_NAME = 'noticia'
ORDER BY ORDINAL_POSITION;

GO

/* PRUEBA 5: REGISTROS POR TABLA */

SELECT 'Empresa' AS Tabla, COUNT(*) AS Total
FROM dbo.empresa

UNION ALL

SELECT 'Categoria', COUNT(*)
FROM dbo.categoria

UNION ALL

SELECT 'Producto', COUNT(*)
FROM dbo.producto

UNION ALL

SELECT 'Oferta', COUNT(*)
FROM dbo.oferta

UNION ALL

SELECT 'Noticia', COUNT(*)
FROM dbo.noticia

UNION ALL

SELECT 'Contacto', COUNT(*)
FROM dbo.Contacto

UNION ALL

SELECT 'Consulta', COUNT(*)
FROM dbo.consulta;

GO
