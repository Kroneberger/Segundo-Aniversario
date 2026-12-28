
/* ==========================================
   CONFIGURACIÓN GENERAL
========================================== */

export const CONFIG = {

    // Estado inicial de la página
    modoInicial: "publica",

    // Modos disponibles
    modos: {
        PUBLICA: "publica",
        PRIVADA: "privada"
    },

    // Configuración del slider
    slider: {
        velocidad: 35, // Segundos para completar el recorrido
        pausaHover: true
    },

    // Configuración del collage
    collage: {
        columnasDesktop: 3,
        columnasTablet: 2,
        columnasMobile: 2
    },

    // Animaciones
    animaciones: {
        duracion: 700,
        activarScroll: true
    }

};


/* ==========================================
   CONTENIDO DE LA PÁGINA
========================================== */

export const CONTENIDO = {

    publica: {
        titulo: "Nuestra historia",
        subtitulo: "Dos años de momentos inolvidables.",
        frase: "Lo mejor de mi vida es poder compartirla con vos."
    },

    privada: {
        titulo: "Nuestro pequeño mundo",
        subtitulo: "Un lugar donde guardamos nuestros recuerdos.",
        frase: "Hay momentos que solamente nosotros podemos entender."
    }

};
