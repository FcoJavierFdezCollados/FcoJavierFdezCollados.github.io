import { clonarTemplate } from "../utils/dom.js";

function crearEtiqueta(texto) {
    const etiqueta = clonarTemplate("etiqueta-template");
    etiqueta.textContent = texto;
    return etiqueta;
}

export function crearEtiquetasLenguajes(lenguajes = []) {
    return lenguajes.map((lenguaje) => {
        const etiqueta = crearEtiqueta(lenguaje);
        etiqueta.classList.add("etiqueta-lenguaje");
        return etiqueta;
    });
}

export function crearEtiquetasTecnologias(tecnologias = []) {
    return tecnologias.map(crearEtiqueta);
}
