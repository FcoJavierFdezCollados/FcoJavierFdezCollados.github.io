import { iniciarBotonTema } from "./components/botonTema.js";
import { crearProyectoDetalle } from "./components/proyectoDetalle.js";
import { obtenerTodosLosProyectos } from "./services/proyectosService.js";
import { buscarElemento } from "./utils/dom.js";

async function iniciarPagina() {
    iniciarBotonTema();

    try {
        const idProyecto = Number(new URLSearchParams(location.search).get("id"));
        const proyectos = await obtenerTodosLosProyectos();
        const proyecto = proyectos.find((candidato) => candidato.id === idProyecto);

        if (!proyecto) {
            buscarElemento("#proyecto-no-encontrado").hidden = false;
            return;
        }

        const proyectosRelacionados = proyectos.filter((candidato) => proyecto.relacionados?.includes(candidato.id));

        document.title = `${proyecto.titulo} · Portfolio`;
        buscarElemento(".enlace-volver").href = proyecto.esConIA ? "index.html#con-ia" : "index.html";
        buscarElemento("#detalle").replaceChildren(crearProyectoDetalle(proyecto, proyectosRelacionados));
    } catch (error) {
        console.error(error);
        buscarElemento("#mensaje-error").hidden = false;
    }
}

iniciarPagina();
