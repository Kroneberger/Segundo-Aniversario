import { FRASES_SORPRESA } from "./frases.js";

const botonRegalo = document.getElementById("regalo-btn");
const contenedorFrase = document.getElementById("sorpresa-frase");
const textoFrase = document.getElementById("sorpresa-texto");

let ultimaFrase = -1;

export function iniciarSorpresa() {
    if (!botonRegalo || !contenedorFrase || !textoFrase) return;

    botonRegalo.addEventListener("click", mostrarFrase);
}

function mostrarFrase() {
    const modo = document.body.dataset.modo || "publica";
    const frases = FRASES_SORPRESA[modo];

    if (!frases || frases.length === 0) return;

    // Evitar repetir inmediatamente la misma frase
    let indice;

    if (frases.length === 1) {
        indice = 0;
    } else {
        do {
            indice = Math.floor(Math.random() * frases.length);
        } while (indice === ultimaFrase);
    }

    ultimaFrase = indice;

    textoFrase.textContent = frases[indice];

    // Reiniciar animaciones
    botonRegalo.classList.remove("regalo-animado");
    contenedorFrase.classList.remove("frase-visible");

    void botonRegalo.offsetWidth;

    botonRegalo.classList.add("regalo-animado");

    setTimeout(() => {
        contenedorFrase.classList.add("frase-visible");
    }, 350);
}