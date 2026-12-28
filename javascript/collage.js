
/* ==========================================
   IMPORTACIONES
========================================== */

import { IMAGENES } from "./imagenes.js";


/* ==========================================
   ELEMENTOS
========================================== */

const collageGrid = document.getElementById("collage-grid");

const modal = document.getElementById("imagen-modal");


/* ==========================================
   INICIALIZACIÓN
========================================== */

export function iniciarCollage() {

    if (!collageGrid || !modal) return;

    renderizarCollage();

    configurarModal();

    configurarAnimaciones();

}


/* ==========================================
   GENERAR COLLAGE
========================================== */

function renderizarCollage() {

    const fragmento = document.createDocumentFragment();

    IMAGENES.forEach(imagen => {

        const tarjeta = crearTarjeta(imagen);

        fragmento.appendChild(tarjeta);

    });

    collageGrid.replaceChildren(fragmento);

}


/* ==========================================
   CREAR TARJETA
========================================== */

function crearTarjeta(imagen) {

    const tarjeta = document.createElement("button");

    tarjeta.type = "button";

    tarjeta.className = "collage-card";

    tarjeta.dataset.id = imagen.id;

    tarjeta.setAttribute(
        "aria-label",
        `Abrir recuerdo: ${imagen.alt || imagen.id}`
    );

    const img = document.createElement("img");

    img.src = imagen.url;

    img.alt = imagen.alt || "Fotografía de un recuerdo";

    img.loading = "lazy";

    img.draggable = false;

    const contenido = document.createElement("span");

    contenido.className = "collage-card-overlay";

    const emoji = document.createElement("span");

    emoji.textContent = imagen.plus?.emoji || "♡";

    contenido.appendChild(emoji);

    tarjeta.append(img, contenido);

    tarjeta.addEventListener("click", () => {

        abrirModal(imagen);

    });

    return tarjeta;

}


/* ==========================================
   ABRIR MODAL
========================================== */

function abrirModal(imagen) {

    const img = modal.querySelector("#modal-imagen");

    const lugar = modal.querySelector("#modal-lugar");

    const fecha = modal.querySelector("#modal-fecha");

    const contexto = modal.querySelector("#modal-contexto");

    const plusTitulo = modal.querySelector("#modal-plus-titulo");

    const plusDescripcion = modal.querySelector("#modal-plus-descripcion");

    const plusEmoji = modal.querySelector("#modal-plus-emoji");


    img.src = imagen.url;

    img.alt = imagen.alt || "Recuerdo especial";

    lugar.textContent = imagen.lugar || "";

    fecha.textContent = imagen.fecha
        ? formatearFecha(imagen.fecha)
        : "";

    contexto.textContent = imagen.contexto || "";

    plusTitulo.textContent = imagen.plus?.titulo || "";

    plusDescripcion.textContent = imagen.plus?.descripcion || "";

    plusEmoji.textContent = imagen.plus?.emoji || "♡";


    modal.showModal();

}


/* ==========================================
   FORMATO DE FECHA
========================================== */

function formatearFecha(fecha) {

    const [dia, mes, anio] = fecha.split("/").map(Number);

    const fechaLocal = new Date(anio, mes - 1, dia);

    return new Intl.DateTimeFormat("es-AR", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(fechaLocal);

}


/* ==========================================
   CERRAR MODAL
========================================== */

function configurarModal() {

    const cerrar = modal.querySelector(".modal-cerrar");

    cerrar.addEventListener("click", () => {

        modal.close();

    });

    modal.addEventListener("click", evento => {

        if (evento.target === modal) {

            modal.close();

        }

    });

}


/* ==========================================
   ANIMACIONES AL SCROLL
========================================== */

function configurarAnimaciones() {
    const encabezado = collageGrid
        .closest("#collage-conteiner")
        ?.querySelector(".collage-encabezado");

    const elementos = [
        ...collageGrid.querySelectorAll(".collage-card"),
        ...(encabezado ? [encabezado] : [])
    ];

    if (!("IntersectionObserver" in window)) {
        elementos.forEach(elemento => elemento.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver((entradas, observador) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observador.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.12
    });

    elementos.forEach(elemento => observer.observe(elemento));
}
