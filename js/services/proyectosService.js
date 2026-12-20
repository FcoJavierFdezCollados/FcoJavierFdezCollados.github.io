const URL_PROYECTOS_PERSONALES = "data/proyectos-personales.json";
const URL_PROYECTOS_CON_IA = "data/proyectos-ia.json";

async function leerProyectos(url, esConIA) {
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
        throw new Error(`No se ha podido leer ${url}: HTTP ${respuesta.status}`);
    }

    const proyectos = await respuesta.json();
    return proyectos.map((proyecto) => ({ ...proyecto, esConIA }));
}

export function obtenerProyectosPersonales() {
    return leerProyectos(URL_PROYECTOS_PERSONALES, false);
}

export function obtenerProyectosConIA() {
    return leerProyectos(URL_PROYECTOS_CON_IA, true);
}

export async function obtenerTodosLosProyectos() {
    const listas = await Promise.all([obtenerProyectosPersonales(), obtenerProyectosConIA()]);
    return listas.flat();
}
