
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
        velocidad: 80, // Segundos para completar el recorrido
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
        titulo: "Feliz segundo aniversariooo",
        subtitulo: "Dos años hermosos con vos",
        frase: "Lo mejor de mi vida es poder compartirla con vos."
    },

    privada: {
        titulo: "Feliz segundo aniversarioo preciosa",
        subtitulo: "Dos años con el amorch de mi vida",
        frase: "Hay momentos que solamente nosotros podemos entender."
    }

};
