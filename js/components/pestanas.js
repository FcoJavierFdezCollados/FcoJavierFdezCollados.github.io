import { buscarElemento } from "../utils/dom.js";

const HASH_PESTANA_CON_IA = "#con-ia";

// La pestaña abierta se guarda en la URL para volver a ella desde el detalle de un proyecto
export function iniciarPestanas() {
    const pestanaSinIA = buscarElemento("#pestana-sin-ia");
    const pestanaConIA = buscarElemento("#pestana-con-ia");

    pestanaSinIA.addEventListener("shown.bs.tab", () => history.replaceState(null, "", location.pathname));
    pestanaConIA.addEventListener("shown.bs.tab", () => history.replaceState(null, "", HASH_PESTANA_CON_IA));

    if (location.hash === HASH_PESTANA_CON_IA) {
        bootstrap.Tab.getOrCreateInstance(pestanaConIA).show();
    }
}
