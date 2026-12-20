import { buscarElemento } from "../utils/dom.js";
import { crearProyectoCard } from "./proyectoCard.js";

export function pintarListaProyectos(proyectos, selectorLista, selectorMensajeVacio) {
    buscarElemento(selectorLista).replaceChildren(...proyectos.map(crearProyectoCard));
    buscarElemento(selectorMensajeVacio).hidden = proyectos.length > 0;
}
