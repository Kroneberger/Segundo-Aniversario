
import { FRASES_SORPRESA } from "./frases.js";


/* ==========================================
   ELEMENTOS
========================================== */

const botonRegalo = document.getElementById("regalo-btn");

const contenedorFrase = document.getElementById("sorpresa-frase");

const textoFrase = document.getElementById("sorpresa-texto");

const imagenSorpresa = document.getElementById("sorpresa-imagen");


/* ==========================================
   VARIABLES
========================================== */

let ultimaSorpresa = -1;


/* ==========================================
   INICIALIZACIÓN
========================================== */

export function iniciarSorpresa() {

    if (
        !botonRegalo ||
        !contenedorFrase ||
        !textoFrase ||
        !imagenSorpresa
    ) return;

    botonRegalo.addEventListener("click", mostrarSorpresa);
}


/* ==========================================
   MOSTRAR SORPRESA
========================================== */

function mostrarSorpresa() {

    const modo = document.body.dataset.modo || "publica";

    const sorpresas = FRASES_SORPRESA[modo];

    if (!sorpresas || sorpresas.length === 0) return;


    // Evitar repetir inmediatamente la misma sorpresa

    let indice;

    if (sorpresas.length === 1) {

        indice = 0;

    } else {

        do {
            indice = Math.floor(Math.random() * sorpresas.length);

        } while (indice === ultimaSorpresa);

    }

    ultimaSorpresa = indice;

    const sorpresa = sorpresas[indice];


    // Ocultar ambos contenidos

    textoFrase.style.display = "none";
    imagenSorpresa.style.display = "none";


    // Mostrar según el tipo de sorpresa

    if (sorpresa.tipo === "texto") {

        textoFrase.textContent = sorpresa.contenido;

        textoFrase.style.display = "block";

    } else if (sorpresa.tipo === "imagen") {

        imagenSorpresa.src = sorpresa.contenido;

        imagenSorpresa.style.display = "block";

    } else {

        return;

    }


    // Reiniciar animaciones

    botonRegalo.classList.remove("regalo-animado");

    contenedorFrase.classList.remove("frase-visible");

    void botonRegalo.offsetWidth;

    botonRegalo.classList.add("regalo-animado");


    // Mostrar sorpresa

    setTimeout(() => {

        contenedorFrase.classList.add("frase-visible");

    }, 350);

}
