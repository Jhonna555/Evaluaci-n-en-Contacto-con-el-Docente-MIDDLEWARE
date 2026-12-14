
/* =========================================================
   SANTA CLARA GARDENS
   PROYECTO FINAL - MIDDLEWARE
   NOTICIAS DINAMICAS DESDE SQL SERVER
========================================================= */

document.addEventListener("DOMContentLoaded", async () => {

    const catalogo = document.getElementById(
        "catalogoNoticias"
    );

    const estado = document.getElementById(
        "estadoNoticias"
    );

    if (!catalogo || !estado) {
        return;
    }

    try {

        estado.textContent = "Consultando noticias...";

        const respuesta = await fetch(
            "/api/noticias",
            { cache: "no-store" }
        );

        const resultado = await respuesta.json();

        if (!respuesta.ok || !resultado.ok) {

            throw new Error(
                resultado.mensaje ||
                "Error al consultar noticias."
            );

        }

        catalogo.replaceChildren();

        estado.textContent =
            resultado.total + " noticia(s) publicada(s).";

        if (resultado.noticias.length === 0) {

            estado.textContent =
                "Actualmente no existen noticias publicadas.";

            return;

        }

        resultado.noticias.forEach(noticia => {

            // Crear tarjeta de noticia.

            const tarjeta = document.createElement("article");
            tarjeta.className = "news-card";

            // Imagen.

            const imagen = document.createElement("img");

            imagen.src = "/images/" + encodeURIComponent(
                noticia.imagen || "isotipo.svg"
            );

            imagen.alt = noticia.titulo;
            imagen.loading = "lazy";

            // Contenedor del contenido.

            const cuerpo = document.createElement("div");
            cuerpo.className = "news-content";

            // Fecha de publicación.

            const fecha = document.createElement("time");
            fecha.className = "news-date";
            fecha.dateTime = noticia.fecha_publicacion;

            fecha.textContent = new Intl.DateTimeFormat(
                "es-EC",
                {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC"
                }
            ).format(
                new Date(
                    noticia.fecha_publicacion +
                    "T00:00:00Z"
                )
            );

            // Título.

            const titulo = document.createElement("h3");
            titulo.textContent = noticia.titulo;

            // Contenido.

            const contenido = document.createElement("p");
            contenido.textContent = noticia.contenido;

            // Construir tarjeta.

            cuerpo.append(
                fecha,
                titulo,
                contenido
            );

            tarjeta.append(
                imagen,
                cuerpo
            );

            catalogo.appendChild(tarjeta);

        });

    } catch (error) {

        catalogo.replaceChildren();

        estado.textContent =
            "No fue posible cargar las noticias.";

        console.error(
            "Error al cargar noticias:",
            error
        );

    }

});
