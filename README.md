
# Santa Clara Gardens

## Evaluación en Contacto con el Docente - Middleware

### Información académica

- Universidad: Universidad Internacional del Ecuador (UIDE)
- Estudiante: Jhonnatan Salazar
- Semestre: Quinto semestre
- Actividad: Evaluación en Contacto con el Docente
- Año: 2026

## 1. Descripción del proyecto

Santa Clara Gardens es un sitio web empresarial orientado
a la presentación de una empresa florícola ecuatoriana
dedicada a la producción y exportación de rosas.

El proyecto implementa una arquitectura middleware mediante
Python y Flask, integrando un frontend web, una base de
datos SQL Server y servicios externos de correo electrónico,
información meteorológica y transferencia de archivos.

## 2. Objetivo

Desarrollar un sitio web empresarial funcional mediante la
integración de diferentes tecnologías y servicios utilizando
middleware como intermediario entre los componentes
del sistema.

## 3. Tecnologías utilizadas

| Tecnología | Versión o descripción |
|---|---|
| Python | 3.14.6 |
| Flask | 3.1.3 |
| pyodbc | 5.5.0 |
| Requests | 2.34.2 |
| python-dotenv | 1.2.4 |
| SQL Server | SQL Server Express |
| ODBC | Driver 18 for SQL Server |
| HTML | HTML5 |
| CSS | CSS3 |
| JavaScript | JavaScript y jQuery |
| Correo electrónico | SMTP |
| Clima | OpenWeatherMap API |
| Localización | Google Maps |
| FTP | ftplib de Python |
| Control de versiones | Git y GitHub |
| Editor | Visual Studio Code |

## 4. Funcionalidades implementadas

### Home

- Información empresarial.
- Indicadores corporativos.
- Variedades destacadas.
- Información sobre la finca.

### Empresa

- Misión.
- Visión.
- Valores corporativos.
- Organigrama empresarial.
- Fotografías y cargos de colaboradores.

### Productos

- Recuperación de productos desde SQL Server.
- Visualización dinámica de imágenes y descripciones.
- Búsqueda por nombre.
- Filtros por categorías.

### Ofertas del mes

- Consulta de ofertas desde SQL Server.
- Validación de fechas de vigencia.
- Visualización de ofertas activas.
- Exclusión de ofertas vencidas.

### Localización

- Dirección de la empresa.
- Integración de Google Maps.
- Enlace de acceso a la ubicación geográfica.

### Contacto

- Formulario con nombre, email y mensaje.
- Botón Guardar.
- Almacenamiento de solicitudes en SQL Server.
- Envío automático de correo de confirmación.
- Número de referencia de la solicitud.

### Noticias

- Recuperación dinámica desde SQL Server.
- Fecha de publicación.
- Título.
- Contenido.
- Imagen.
- Control del estado de publicación.

### Clima

- Integración con OpenWeatherMap.
- Temperatura actual.
- Humedad.
- Condiciones meteorológicas.
- Velocidad del viento.
- Fecha de actualización.

## 5. Arquitectura del sistema

```mermaid
flowchart TD
    A[Frontend HTML CSS JavaScript] <--> B[Middleware Flask]
    B <--> C[SQL Server]
    B <--> D[OpenWeatherMap API]
    B --> E[Servidor SMTP]
    F[Script Python ftplib] --> G[Servidor FTP]
    H[Git] --> I[GitHub]
```

## 6. Servicios REST

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/productos | Consulta de productos |
| GET | /api/ofertas | Consulta de ofertas vigentes |
| GET | /api/noticias | Consulta de noticias |
| GET | /api/clima | Consulta del clima actual |
| POST | /api/contacto | Registro de contacto |

## 7. Base de datos

Nombre de la base de datos:

ta1_santa_clara

Tablas principales:

- empresa
- categoria
- producto
- oferta
- noticia
- Contacto
- consulta

Los scripts de creación y actualización se encuentran
en el directorio sql.

## 8. Estructura del proyecto

```text
Proyecto/
├── css/
├── docs/
├── images/
├── js/
├── pages/
├── python/
│   ├── api_clima.py
│   ├── conexion.py
│   ├── contacto.py
│   ├── correo.py
│   ├── gestor_noticias.py
│   ├── gestor_ofertas.py
│   ├── gestor_productos.py
│   ├── requirements.txt
│   └── subir_ftp.py
├── sql/
├── tests/
├── .env.example
├── .gitignore
├── app.py
├── index.html
└── README.md
```

## 9. Instalación

Clonar el repositorio:

```powershell
git clone https://github.com/Jhonna555/Evaluaci-n-en-Contacto-con-el-Docente-MIDDLEWARE.git
```

Ingresar al proyecto:

```powershell
cd Evaluaci-n-en-Contacto-con-el-Docente-MIDDLEWARE
```

Crear el entorno virtual:

```powershell
python -m venv .venv
```

Activar el entorno virtual:

```powershell
.\.venv\Scripts\Activate.ps1
```

Instalar las dependencias:

```powershell
python -m pip install -r python/requirements.txt
```

## 10. Configuración

Crear el archivo de variables de entorno:

```powershell
Copy-Item .env.example .env
```

Completar las variables correspondientes a:

- SQL Server.
- Servicio SMTP.
- OpenWeatherMap.
- Servidor FTP.
- Configuración de Flask.

Las credenciales reales no se incluyen en el repositorio.

Generar una clave secreta local:

```powershell
python -c "import secrets; from dotenv import set_key; set_key('.env', 'SECRET_KEY', secrets.token_hex(32))"
```

Ejecutar los scripts SQL de creación y actualización
según el estado de la base de datos.

## 11. Ejecución

Iniciar el servidor Flask:

```powershell
python app.py
```

Acceder desde el navegador:

http://127.0.0.1:5000

No utilizar Live Server para las funcionalidades
que requieren los endpoints de Python.

## 12. Transferencia FTP

Verificar la disponibilidad del servidor FTP:

```powershell
Test-NetConnection 127.0.0.1 -Port 21
```

Ejecutar el script de transferencia:

```powershell
python python/subir_ftp.py
```

Durante la prueba funcional se transfirieron
satisfactoriamente 59 archivos al servidor FTP local.

## 13. Resultados de las pruebas

| Prueba | Resultado |
|---|---|
| Disponibilidad de las páginas | 8 de 8, HTTP 200 |
| Productos recuperados | 8 |
| Categorías de productos | 6 |
| Ofertas vigentes en diciembre de 2026 | 3 |
| Noticias publicadas | 2 |
| Registro de contacto | Satisfactorio |
| Correo de confirmación | Recibido correctamente |
| API del clima | Funcional |
| Transferencia FTP | 59 archivos |
| Sintaxis Python | Sin errores reportados |

## 14. Seguridad y limitaciones

- Variables sensibles almacenadas en el archivo .env.
- Exclusión de credenciales mediante .gitignore.
- Plantilla .env.example sin credenciales reales.
- Modo Debug de Flask desactivado.
- Consultas SQL parametrizadas en las funcionalidades
  implementadas.
- Auditoría de coincidencias de credenciales en archivos
  de texto.
- Exclusión de respaldos y documentos privados.

El proyecto se ejecuta en un entorno académico local.
La transferencia FTP no constituye un despliegue público
del servidor Flask.

La validación del certificado SQL Server, CSRF,
rate limiting, FTPS y renovación de credenciales
permanecen como mejoras pendientes.

Las ofertas corresponden a registros de demostración
académica y su vigencia depende de las fechas almacenadas
en SQL Server.

## 15. Autor

Jhonnatan Salazar

Universidad Internacional del Ecuador - UIDE

Proyecto académico de Middleware - 2026.
