import { CONFIG, CONTENIDO } from "./constantes.js";
import { IMAGENES } from "./imagenes.js";
import { iniciarSlider } from "./slider.js";
import { iniciarCollage } from "./collage.js";
import { iniciarSorpresa } from "./sorpresa.js";

// CAMBIAR POR TU CONTRASEÑA
const CLAVE_PRIVADA = "Candela2111";

document.addEventListener("DOMContentLoaded", iniciarPagina);

function iniciarPagina() {
    console.log("❤️ Página iniciada");
    console.log("Fotografías:", IMAGENES.length);

    configurarContenido(CONFIG.modoInicial);
    iniciarSlider();
    iniciarCollage();
    iniciarSorpresa();
    configurarControlPrivacidad();

    document.body.dataset.modo = CONFIG.modoInicial;
}

function configurarContenido(modo) {
    const contenido = CONTENIDO[modo];

    if (!contenido) return;

    document.getElementById("inicio-titulo").textContent =
        contenido.titulo;

    document.getElementById("inicio-subtitulo").textContent =
        contenido.subtitulo;
}

function configurarControlPrivacidad() {
    const formulario = document.getElementById("modo-form");
    const inputClave = document.getElementById("clave-privada");
    const botonPublico = document.getElementById("btn-publico");
    const estadoTexto = document.getElementById("estado-texto");
    const mensaje = document.getElementById("control-mensaje");

    if (!formulario || !inputClave || !botonPublico) return;

    formulario.addEventListener("submit", evento => {
        evento.preventDefault();

        if (inputClave.value === CLAVE_PRIVADA) {
            cambiarModo(CONFIG.modos.PRIVADA);

            inputClave.value = "";
            mensaje.textContent = "";
        } else {
            mensaje.textContent = "La contraseña es incorrecta.";
            inputClave.value = "";
            inputClave.focus();
        }
    });

    const togglePassword = document.getElementById("toggle-password");
    const iconoOjo = document.getElementById("icono-ojo");

    togglePassword.addEventListener("click", () => {
        const mostrar = inputClave.type === "password";

        inputClave.type = mostrar ? "text" : "password";

        togglePassword.setAttribute(
            "aria-label",
            mostrar ? "Ocultar contraseña" : "Mostrar contraseña"
        );

        togglePassword.setAttribute(
            "aria-pressed",
            String(mostrar)
        );

        iconoOjo.innerHTML = mostrar
            ? `
                <path d="M3 3l18 18"/>
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
                <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a15.5 15.5 0 0 1-3.1 3.9"/>
                <path d="M6.6 6.6C3.6 8.4 2 12 2 12s3.5 7 10 7c1.1 0 2.1-.2 3-.5"/>
                `
            : `
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
                <circle cx="12" cy="12" r="3"/>
                `;
    }); 

    botonPublico.addEventListener("click", () => {
        cambiarModo(CONFIG.modos.PUBLICA);
        mensaje.textContent = "";
    });

    function cambiarModo(modo) {
        document.body.dataset.modo = modo;

        configurarContenido(modo);

        const esPrivado = modo === CONFIG.modos.PRIVADA;

        estadoTexto.textContent = esPrivado
            ? "Modo privado"
            : "Modo público";

        formulario.hidden = esPrivado;
        botonPublico.hidden = !esPrivado;

        document.body.classList.toggle("modo-privado", esPrivado);
    }
}