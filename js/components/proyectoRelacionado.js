import { buscarElemento, clonarTemplate } from "../utils/dom.js";

export function crearProyectoRelacionado(proyecto) {
    const relacionado = clonarTemplate("proyecto-relacionado-template");
    relacionado.href = `proyecto.html?id=${proyecto.id}`;
    buscarElemento(".relacionado-titulo", relacionado).textContent = proyecto.titulo;
    return relacionado;
}
