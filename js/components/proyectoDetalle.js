import { buscarElemento, clonarTemplate } from "../utils/dom.js";
import { crearApartado } from "./apartado.js";
import { rellenarProyectoFicha } from "./proyectoFicha.js";
import { crearProyectoImagen } from "./proyectoImagen.js";
import { crearProyectoRelacionado } from "./proyectoRelacionado.js";

const APARTADOS_PROYECTO_PERSONAL = [
    { campo: "planteamiento", titulo: "Planteamiento" },
    { campo: "dificultades", titulo: "Dificultades" },
    { campo: "leccionesAprendidas", titulo: "Lecciones aprendidas" },
];

const APARTADOS_PROYECTO_CON_IA = [
    { campo: "planteamiento", titulo: "Planteamiento" },
    { campo: "planificacion", titulo: "Planificación" },
    { campo: "flujoTrabajo", titulo: "Flujo de trabajo" },
    { campo: "agentes", titulo: "Agentes" },
    { campo: "skillsIA", titulo: "Skills" },
];

function crearApartados(proyecto) {
    const apartados = proyecto.esConIA ? APARTADOS_PROYECTO_CON_IA : APARTADOS_PROYECTO_PERSONAL;

    return apartados
        .filter((apartado) => proyecto[apartado.campo])
        .map((apartado) => crearApartado(apartado.titulo, proyecto[apartado.campo]));
}

export function crearProyectoDetalle(proyecto, proyectosRelacionados) {
    const detalle = clonarTemplate("proyecto-detalle-template");
    detalle.classList.add(proyecto.esConIA ? "seccion-con-ia" : "seccion-sin-ia");

    buscarElemento(".detalle-titulo", detalle).textContent = proyecto.titulo;
    buscarElemento(".proyecto-descripcion", detalle).textContent = proyecto.descripcion;
    buscarElemento(".proyecto-imagen", detalle).append(crearProyectoImagen(proyecto));
    buscarElemento(".detalle-apartados", detalle).append(...crearApartados(proyecto));
    buscarElemento(".lista-relacionados", detalle).append(...proyectosRelacionados.map(crearProyectoRelacionado));
    buscarElemento(".detalle-relacionados", detalle).hidden = proyectosRelacionados.length === 0;
    rellenarProyectoFicha(detalle, proyecto);

    return detalle;
}
