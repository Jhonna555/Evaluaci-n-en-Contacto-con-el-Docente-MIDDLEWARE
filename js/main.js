/* =========================================================
   SANTA CLARA GARDENS
   JAVASCRIPT / DOM / JQUERY GENERAL
   Trabajo Autónomo 1 - Programación de Middleware
   Autor: Jhonnatan Salazar
========================================================= */

/* =========================================================
   ESPERAR A QUE EL DOCUMENTO ESTÉ COMPLETAMENTE CARGADO
========================================================= */
$(document).ready(function () {

    /* =====================================================
       1. AÑO ACTUAL EN EL FOOTER (DOM + JQUERY)
    ====================================================== */
    $("#currentYear").text(new Date().getFullYear());

    /* =====================================================
       2. MENÚ RECEPTIVO Y ACCESIBLE
    ====================================================== */
    $("#menuToggle").on("click", function () {
        const abierto = $(this).attr("aria-expanded") === "true";
        $(this).attr("aria-expanded", String(!abierto));
        $("#mainNav").toggleClass("active", !abierto);
    });
    $("#mainNav a").on("click", function () {
        $("#menuToggle").attr("aria-expanded", "false");
        $("#mainNav").removeClass("active");
    });

    /* =====================================================
       3. HEADER Y BOTÓN VOLVER ARRIBA
    ====================================================== */
    function actualizarScroll() {
        const scrollPosition = $(window).scrollTop();
        $("#mainHeader").toggleClass("scrolled", scrollPosition > 70);
        $("#backToTop").toggleClass("visible", scrollPosition > 450);
    }
    $(window).on("scroll", actualizarScroll);
    actualizarScroll();
    $("#backToTop").on("click", function () {
        $("html, body").animate(
            { scrollTop: 0 },
            550
        );
    });

    
/* =====================================================
   4. CATALOGO DINAMICO DESDE SQL SERVER
====================================================== */

const $catalogo = $("#catalogoProductos");

if ($catalogo.length) {

    let productosBD = [];

    const $contador = $("#contadorProductos");
    const $filtro = $("#filtrarColor");

    function renderizarCatalogo() {

        const texto = $("#buscarProducto")
            .val()
            .toLocaleLowerCase("es")
            .trim();

        const colorSeleccionado = $filtro.val();

        const encontrados = productosBD.filter(producto => {

            const coincideNombre = producto.nombre
                .toLocaleLowerCase("es")
                .includes(texto);

            const coincideColor =
                colorSeleccionado === "todos" ||
                producto.color === colorSeleccionado;

            return coincideNombre && coincideColor;

        });

        $catalogo.empty();

        if (encontrados.length === 0) {

            $catalogo.append(
                $("<p>")
                    .addClass("empty-state")
                    .text("No se encontraron variedades.")
            );

        }

        encontrados.forEach(producto => {

            const $tarjeta = $("<article>")
                .addClass("product-card");

            const $imagen = $("<img>").attr({

                src: "/images/" + encodeURIComponent(
                    producto.imagen || "isotipo.svg"
                ),

                alt: "Rosa " + producto.nombre,

                loading: "lazy"

            });

            const $contenido = $("<div>");

            $contenido.append(
                $("<span>")
                    .addClass("card-tag")
                    .text(producto.color)
            );

            $contenido.append(
                $("<h3>").text(producto.nombre)
            );

            $contenido.append(
                $("<p>").text(producto.descripcion || "")
            );

            $tarjeta
                .append($imagen, $contenido)
                .appendTo($catalogo);

        });

        $contador.text(
            encontrados.length +
            " variedad(es) encontradas."
        );

    }


    async function cargarProductos() {

        $contador.text(
            "Consultando productos..."
        );

        try {

            const respuesta = await fetch(
                "/api/productos",
                { cache: "no-store" }
            );

            const resultado = await respuesta.json();

            if (!respuesta.ok || !resultado.ok) {

                throw new Error(
                    resultado.mensaje ||
                    "Error al consultar productos."
                );

            }

            productosBD = resultado.productos;

            const colores = [
                ...new Set(
                    productosBD.map(
                        producto => producto.color
                    )
                )
            ].sort();

            $filtro
                .find("option:not([value='todos'])")
                .remove();

            colores.forEach(color => {

                $("<option>")
                    .val(color)
                    .text(color)
                    .appendTo($filtro);

            });

            renderizarCatalogo();

        } catch (error) {

            productosBD = [];

            $catalogo.empty();

            $contador.text(
                "No fue posible cargar los productos. " +
                "Intenta nuevamente."
            );

            console.error(error);

        }

    }

    $("#buscarProducto")
        .on("input", renderizarCatalogo);

    $filtro
        .on("change", renderizarCatalogo);

    $("#limpiarFiltros").on("click", function () {

        $("#buscarProducto").val("");

        $filtro.val("todos");

        renderizarCatalogo();

    });

    cargarProductos();

}


/* =====================================================
   4.1. OFERTAS DINAMICAS DESDE SQL SERVER
====================================================== */

const $catalogoOfertas = $("#catalogoOfertas");

if ($catalogoOfertas.length) {

    async function cargarOfertas() {

        const $estado = $("#estadoOfertas");

        $estado.text("Consultando ofertas...");

        try {

            const respuesta = await fetch(
                "/api/ofertas",
                { cache: "no-store" }
            );

            const resultado = await respuesta.json();

            if (!respuesta.ok || !resultado.ok) {

                throw new Error(
                    resultado.mensaje ||
                    "Error al consultar ofertas."
                );

            }

            $catalogoOfertas.empty();

            $estado.text(
                resultado.total + " oferta(s) vigente(s)."
            );

            if (resultado.ofertas.length === 0) {

                $catalogoOfertas.append(
                    $("<p>")
                        .addClass("empty-state")
                        .text(
                            "Actualmente no existen ofertas vigentes."
                        )
                );

                return;

            }

            resultado.ofertas.forEach(oferta => {

                const $tarjeta = $("<article>")
                    .addClass("product-card offer-card");

                const $imagen = $("<img>").attr({

                    src: "/images/" + encodeURIComponent(
                        oferta.imagen || "isotipo.svg"
                    ),

                    alt: "Rosa " + oferta.producto,

                    loading: "lazy"

                });

                const $contenido = $("<div>");

                $contenido.append(
                    $("<span>")
                        .addClass("offer-badge")
                        .text("Oferta del mes")
                );

                $contenido.append(
                    $("<h3>").text(oferta.titulo)
                );

                $contenido.append(
                    $("<p>").text(oferta.descripcion || "")
                );

                $contenido.append(
                    $("<p>")
                        .addClass("offer-date")
                        .text(
                            "Vigencia: " +
                            oferta.fecha_inicio
                                .split("-").reverse().join("/") +
                            " al " +
                            oferta.fecha_fin
                                .split("-").reverse().join("/")
                        )
                );

                $contenido.append(
                    $("<a>")
                        .addClass("btn btn-dark")
                        .attr("href", "contacto.html")
                        .text("Consultar disponibilidad")
                );

                $tarjeta
                    .append($imagen, $contenido)
                    .appendTo($catalogoOfertas);

            });

        } catch (error) {

            $catalogoOfertas.empty();

            $estado.text(
                "No fue posible cargar las ofertas."
            );

            console.error(error);

        }

    }

    cargarOfertas();

}


    
    /* =====================================================
       5. FORMULARIO DE CONTACTO - API REST
       Trabajo Autónomo 2
       Almacenamiento mediante Flask y SQL Server.
    ====================================================== */

    $("#formContacto").on("submit", async function (evento) {

        evento.preventDefault();

        const formulario = this;
        const $estado = $("#estadoContacto");
        const $boton = $("#btnGuardar");

        // Validación de los campos HTML5.
        if (!formulario.checkValidity()) {

            $estado
                .removeClass("success")
                .addClass("error")
                .text("Revisa los campos obligatorios.");

            formulario.reportValidity();

            return;
        }

        // Construcción del objeto JSON.
        const datos = {
            nombre: $("#nombre").val().trim(),
            email: $("#correo").val().trim(),
            mensaje: $("#mensaje").val().trim()
        };

        if (datos.nombre.length < 3 ||
            datos.mensaje.length < 10) {

            $estado
                .removeClass("success")
                .addClass("error")
                .text("El nombre debe tener al menos 3 caracteres y el mensaje al menos 10.");

            return;
        }

        // Evitar envíos simultáneos.
        $boton.prop("disabled", true).text("Guardando...");

        $estado
            .removeClass("success error")
            .text("Registrando tu mensaje...");

        try {

            // Solicitud HTTP POST al middleware Flask.
            const respuesta = await fetch("/api/contacto", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(datos)

            });

            const resultado = await respuesta.json();

            if (!respuesta.ok || !resultado.ok) {
                throw new Error(
                    resultado.mensaje ||
                    "No fue posible registrar el mensaje."
                );
            }

            // Confirmación del almacenamiento.
            $estado
                .removeClass("error")
                .addClass("success")
                .text(resultado.mensaje);

            formulario.reset();

            console.log(
                "Contacto registrado:",
                resultado.id_contacto
            );

        } catch (error) {

            $estado
                .removeClass("success")
                .addClass("error")
                .text(error.message);

        } finally {

            $boton
                .prop("disabled", false)
                .text("Guardar");

        }

    });


    /* =====================================================
       6. NOTICIAS: EXPANDIR Y CONTRAER DETALLES (JQUERY)
    ====================================================== */
    $(".noticia-toggle").on("click", function () {
        const $boton = $(this);
        const abierto = $boton.attr("aria-expanded") === "true";
        $boton.attr("aria-expanded", String(!abierto));
        $boton.text(abierto ? "Leer más →" : "Leer menos ↑");
        $boton.siblings(".extra-noticia").prop("hidden", abierto);
    });
});
