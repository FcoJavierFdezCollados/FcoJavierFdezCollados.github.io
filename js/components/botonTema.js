import { buscarElemento } from "../utils/dom.js";

function aplicarTema(tema) {
    const html = document.documentElement;
    html.classList.remove("light", "dark");
    html.classList.add(tema);
    html.dataset.bsTheme = tema;
}

function guardarTema(tema) {
    try {
        localStorage.setItem("tema", tema);
    } catch {
        // El navegador tiene bloqueado localStorage: el tema dura hasta salir de la página
    }
}

export function iniciarBotonTema() {
    buscarElemento("#boton-tema").addEventListener("click", () => {
        const temaNuevo = document.documentElement.classList.contains("dark") ? "light" : "dark";
        aplicarTema(temaNuevo);
        guardarTema(temaNuevo);
    });
}
