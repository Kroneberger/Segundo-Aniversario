import { IMAGENES } from "./imagenes.js";

const G$ = id => document.getElementById(id);

const CONTENIDO1 = G$("contenido1");

console.log(IMAGENES[0].url);

const CONTENIDO2 = G$("contenido2");

CONTENIDO2.innerHTML = `<img src="${IMAGENES[0].url}">`;