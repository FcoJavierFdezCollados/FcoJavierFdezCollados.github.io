import { iniciarBotonTema } from "./components/botonTema.js";
import { pintarListaProyectos } from "./components/listaProyectos.js";
import { iniciarPestanas } from "./components/pestanas.js";
import { obtenerProyectosConIA, obtenerProyectosPersonales } from "./services/proyectosService.js";
import { buscarElemento } from "./utils/dom.js";

async function iniciarPagina() {
    iniciarBotonTema();
    iniciarPestanas();

    try {
        const [proyectosPersonales, proyectosConIA] = await Promise.all([
            obtenerProyectosPersonales(),
            obtenerProyectosConIA(),
        ]);

        pintarListaProyectos(proyectosPersonales, "#lista-sin-ia", "#vacio-sin-ia");
        pintarListaProyectos(proyectosConIA, "#lista-con-ia", "#vacio-con-ia");
    } catch (error) {
        console.error(error);
        buscarElemento("#mensaje-error").hidden = false;
    }
}

iniciarPagina();
