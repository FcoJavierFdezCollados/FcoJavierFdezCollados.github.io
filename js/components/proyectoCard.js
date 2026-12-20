import { buscarElemento, clonarTemplate } from "../utils/dom.js";
import { formatearPeriodo } from "../utils/fechas.js";
import { crearEtiquetasLenguajes, crearEtiquetasTecnologias } from "./etiqueta.js";
import { crearProyectoImagen } from "./proyectoImagen.js";

export function crearProyectoCard(proyecto) {
    const card = clonarTemplate("proyecto-card-template");
    const enlace = buscarElemento(".proyecto-enlace", card);
    const etiquetas = [
        ...crearEtiquetasLenguajes(proyecto.lenguajes),
        ...crearEtiquetasTecnologias(proyecto.tecnologias),
    ];

    buscarElemento(".proyecto-imagen", card).append(crearProyectoImagen(proyecto));
    buscarElemento(".proyecto-fechas", card).textContent = formatearPeriodo(proyecto.fechaInicio, proyecto.fechaFin);
    buscarElemento(".proyecto-titulo", card).textContent = proyecto.titulo;
    buscarElemento(".proyecto-descripcion", card).textContent = proyecto.descripcion;
    enlace.href = `proyecto.html?id=${proyecto.id}`;
    enlace.setAttribute("aria-label", `Ver proyecto: ${proyecto.titulo}`);

    const contenedorEtiquetas = buscarElemento(".proyecto-etiquetas", card);
    contenedorEtiquetas.append(...etiquetas);
    contenedorEtiquetas.hidden = etiquetas.length === 0;

    return card;
}
