
/* ==========================================
   IMPORTACIONES
========================================== */

import { IMAGENES } from "./imagenes.js";
import { CONFIG } from "./constantes.js";


/* ==========================================
   ELEMENTOS
========================================== */

const slider = document.getElementById("slider");

const sliderGrupo = document.getElementById("slider-grupo");


/* ==========================================
   INICIALIZACIÓN
========================================== */

export function iniciarSlider() {

    if (!slider || !sliderGrupo || IMAGENES.length === 0) {
        return;
    }

    sliderGrupo.innerHTML = "";

    // Creamos dos secuencias idénticas
    for (let i = 0; i < 2; i++) {

        const secuencia = document.createElement("div");

        secuencia.classList.add("slider-secuencia");

        IMAGENES.forEach(imagen => {

            secuencia.appendChild(crearImagen(imagen));

        });

        sliderGrupo.appendChild(secuencia);

    }

    configurarVelocidad();

    configurarPausa();
    configurarCierreInfo();

}


/* ==========================================
   CREAR IMAGEN
========================================== */

function crearImagen(imagen) {
    const contenedor = document.createElement("div");
    contenedor.classList.add("slider-item");

    contenedor.setAttribute("role", "button");
    contenedor.setAttribute("tabindex", "0");
    contenedor.setAttribute(
        "aria-label",
        `Ver información de ${imagen.alt || "esta fotografía"}`
    );

    const img = document.createElement("img");
    img.src = imagen.url;
    img.alt = imagen.alt || "Recuerdo especial";
    img.draggable = false;

    // Información de la fotografía
    const informacion = document.createElement("div");
    informacion.classList.add("slider-info");

    if (imagen.plus?.titulo) {
        const titulo = document.createElement("h3");
        titulo.textContent = imagen.plus.titulo;
        informacion.appendChild(titulo);
    }

    if (imagen.lugar || imagen.fecha) {
        const datos = document.createElement("span");
        datos.classList.add("slider-info-datos");

        const partes = [];

        if (imagen.lugar) partes.push(imagen.lugar);
        if (imagen.fecha) partes.push(formatearFecha(imagen.fecha));

        datos.textContent = partes.join(" · ");
        informacion.appendChild(datos);
    }

    if (imagen.contexto || imagen.plus?.descripcion) {
        const descripcion = document.createElement("p");
        descripcion.textContent =
            imagen.contexto || imagen.plus.descripcion;

        informacion.appendChild(descripcion);
    }

    contenedor.append(img, informacion);

    const alternarInformacion = evento => {
        evento?.stopPropagation?.();

        const estabaFija = contenedor.classList.contains("info-fija");

        document.querySelectorAll(".slider-item.info-fija")
            .forEach(item => item.classList.remove("info-fija"));

        if (!estabaFija) {
            contenedor.classList.add("info-fija");
        }
    };

    contenedor.addEventListener("click", alternarInformacion);
    contenedor.addEventListener("keydown", evento => {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            alternarInformacion(evento);
        }
    });

    return contenedor;
}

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
   VELOCIDAD
========================================== */

function configurarVelocidad() {

    sliderGrupo.style.setProperty(
        "--slider-duration",
        `${CONFIG.slider.velocidad}s`
    );

}


/* ==========================================
   PAUSA
========================================== */

function configurarPausa() {

    if (!CONFIG.slider.pausaHover) return;

    slider.addEventListener("mouseenter", () => {

        sliderGrupo.classList.add("slider-pausado");

    });

    slider.addEventListener("mouseleave", () => {

        sliderGrupo.classList.remove("slider-pausado");

    });

}

function configurarCierreInfo() {
    document.addEventListener("click", evento => {
        const fotografia = evento.target.closest(".slider-item");

        if (fotografia) return;

        document.querySelectorAll(".slider-item.info-fija")
            .forEach(item => {
                item.classList.remove("info-fija");
            });
    });
}
