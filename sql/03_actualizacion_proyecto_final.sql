
/* =========================================================
   PROYECTO FINAL - MIDDLEWARE
   SANTA CLARA GARDENS
   Autor: Jhonnatan Salazar

   Archivo: 03_actualizacion_proyecto_final.sql

   Objetivos:
   - Conservar la estructura y los registros del TA2.
   - Actualizar informacion empresarial.
   - Completar imagenes de productos.
   - Incorporar ofertas del mes.
   - Actualizar la tabla de noticias.
========================================================= */

USE ta1_santa_clara;
GO

SET NOCOUNT ON;
SET XACT_ABORT ON;
GO

/* =========================================================
   1. ACTUALIZACION DE LA EMPRESA
========================================================= */

UPDATE dbo.empresa
SET
    descripcion = N'Santa Clara Gardens es una empresa
    floricola ecuatoriana ubicada en Tupigachi,
    canton Pedro Moncayo, provincia de Pichincha.
    Se dedica al cultivo y exportacion de rosas premium,
    con un compromiso orientado a la calidad,
    la confianza y la satisfaccion de sus clientes.'
WHERE id_empresa = 1;

GO

/* =========================================================
   2. ACTUALIZACION DE IMAGENES DE PRODUCTOS
========================================================= */

UPDATE dbo.producto
SET imagen = N'deep-purple.jpg'
WHERE id_producto = 10
  AND nombre = N'Deep purple'
  AND (imagen IS NULL OR imagen = N'');

GO

/* =========================================================
   3. AGREGAR CAMPO IMAGEN A LA TABLA NOTICIA
========================================================= */

IF COL_LENGTH('dbo.noticia', 'imagen') IS NULL
BEGIN

    ALTER TABLE dbo.noticia
    ADD imagen NVARCHAR(150) NULL;

    PRINT 'Campo imagen agregado correctamente.';

END
ELSE
BEGIN

    PRINT 'El campo imagen ya existe.';

END;

GO

/* =========================================================
   4. ACTUALIZACION DE NOTICIAS EXISTENTES
========================================================= */

UPDATE dbo.noticia
SET
    titulo = N'El cuidado detrás de cada rosa',

    contenido = N'El cultivo de rosas requiere dedicación,
    planificación y cuidado durante cada etapa del proceso
    productivo. En Santa Clara Gardens, las actividades de
    cultivo, selección y poscosecha están orientadas a
    preservar la calidad de las flores y satisfacer las
    necesidades de nuestros clientes.',

    imagen = N'finca.jpg',

    publicada = 1

WHERE id_noticia = 1
  AND id_empresa = 1;


UPDATE dbo.noticia
SET
    titulo = N'Colores para cada ocasión',

    contenido = N'Las rosas ofrecen una amplia diversidad
    de colores y estilos para diferentes ocasiones.
    Las variedades rojas, blancas, amarillas, rosadas
    y bicolores permiten crear composiciones florales
    adaptadas a distintas celebraciones y preferencias.',

    imagen = N'high-magic.jpg',

    publicada = 1

WHERE id_noticia = 2
  AND id_empresa = 1;

GO

/* =========================================================
   5. DESACTIVAR OFERTAS VENCIDAS
========================================================= */

UPDATE dbo.oferta
SET activa = 0
WHERE fecha_fin < CAST(GETDATE() AS DATE)
  AND activa = 1;

GO

/* =========================================================
   6. OFERTAS DEL MES DE DICIEMBRE 2026

   Registros de demostracion academica.
========================================================= */

DECLARE @InicioMes DATE = '20261201';
DECLARE @FinMes DATE = '20261231';


/* Oferta 1: High Magic */

IF NOT EXISTS (
    SELECT 1
    FROM dbo.oferta
    WHERE id_producto = 6
      AND fecha_inicio = @InicioMes
      AND fecha_fin = @FinMes
)
BEGIN

    INSERT INTO dbo.oferta (
        id_producto,
        titulo,
        descripcion,
        fecha_inicio,
        fecha_fin,
        activa
    )
    VALUES (
        6,
        N'High Magic - Especial de diciembre',
        N'Variedad bicolor destacada del mes.
        Promoción de demostración académica.',
        @InicioMes,
        @FinMes,
        1
    );

END;


/* Oferta 2: Freedom */

IF NOT EXISTS (
    SELECT 1
    FROM dbo.oferta
    WHERE id_producto = 1
      AND fecha_inicio = @InicioMes
      AND fecha_fin = @FinMes
)
BEGIN

    INSERT INTO dbo.oferta (
        id_producto,
        titulo,
        descripcion,
        fecha_inicio,
        fecha_fin,
        activa
    )
    VALUES (
        1,
        N'Freedom - Especial navideño',
        N'Rosas rojas ideales para las celebraciones
        de diciembre. Promoción de demostración académica.',
        @InicioMes,
        @FinMes,
        1
    );

END;


/* Oferta 3: Mondial */

IF NOT EXISTS (
    SELECT 1
    FROM dbo.oferta
    WHERE id_producto = 3
      AND fecha_inicio = @InicioMes
      AND fecha_fin = @FinMes
)
BEGIN

    INSERT INTO dbo.oferta (
        id_producto,
        titulo,
        descripcion,
        fecha_inicio,
        fecha_fin,
        activa
    )
    VALUES (
        3,
        N'Mondial - Selección de temporada',
        N'Rosas blancas para composiciones florales
        de fin de año. Promoción de demostración académica.',
        @InicioMes,
        @FinMes,
        1
    );

END;

GO

PRINT 'Actualizacion del Proyecto Final completada.';
GO
