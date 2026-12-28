
import { CONFIG, CONTENIDO } from "./constantes.js";
import { IMAGENES } from "./imagenes.js";
import { iniciarSlider } from "./slider.js";
import { iniciarCollage } from "./collage.js";

document.addEventListener("DOMContentLoaded", iniciarPagina);

function iniciarPagina() {
    console.log("❤️ Página iniciada");
    console.log("Fotografías:", IMAGENES.length);
    configurarContenido();
    iniciarSlider();
    iniciarCollage();
}

function configurarContenido() {
    const contenido = CONTENIDO[CONFIG.modoInicial];
    if (!contenido) return;
    document.getElementById("inicio-titulo").textContent =
        contenido.titulo;
    document.getElementById("inicio-subtitulo").textContent =
        contenido.subtitulo;
}
