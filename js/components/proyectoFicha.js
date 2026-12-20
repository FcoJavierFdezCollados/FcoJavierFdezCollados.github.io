import { buscarElemento } from "../utils/dom.js";
import { formatearPeriodo } from "../utils/fechas.js";
import { crearEtiquetasLenguajes, crearEtiquetasTecnologias } from "./etiqueta.js";

function rellenarEtiquetas(seccion, etiquetas) {
    buscarElemento(".etiquetas", seccion).append(...etiquetas);
    seccion.hidden = etiquetas.length === 0;
}

function rellenarEnlace(enlace, url) {
    enlace.hidden = !url;

    if (url) {
        enlace.href = url;
    }
}

export function rellenarProyectoFicha(detalle, proyecto) {
    buscarElemento(".proyecto-fechas", detalle).textContent = formatearPeriodo(proyecto.fechaInicio, proyecto.fechaFin);
    rellenarEtiquetas(buscarElemento(".ficha-lenguajes", detalle), crearEtiquetasLenguajes(proyecto.lenguajes));
    rellenarEtiquetas(buscarElemento(".ficha-tecnologias", detalle), crearEtiquetasTecnologias(proyecto.tecnologias));
    rellenarEnlace(buscarElemento(".enlace-web", detalle), proyecto.webUrl);
    rellenarEnlace(buscarElemento(".enlace-repositorio", detalle), proyecto.repositorioUrl);
    buscarElemento(".ficha-enlaces", detalle).hidden = !proyecto.webUrl && !proyecto.repositorioUrl;
}
