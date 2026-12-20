import { buscarElemento, clonarTemplate } from "../utils/dom.js";

export function crearApartado(titulo, texto) {
    const apartado = clonarTemplate("apartado-template");
    buscarElemento(".apartado-titulo", apartado).textContent = titulo;
    buscarElemento(".apartado-texto", apartado).textContent = texto;
    return apartado;
}
