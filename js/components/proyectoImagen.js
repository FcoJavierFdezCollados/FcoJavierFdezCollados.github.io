const ICONO_PROYECTO_PERSONAL = "bi-code-slash";
const ICONO_PROYECTO_CON_IA = "bi-robot";

// Si el proyecto no tiene captura, se muestra un icono en su lugar
export function crearProyectoImagen(proyecto) {
    if (proyecto.imagenUrl) {
        const imagen = document.createElement("img");
        imagen.src = proyecto.imagenUrl;
        imagen.alt = `Captura de ${proyecto.titulo}`;
        return imagen;
    }

    const icono = document.createElement("i");
    icono.classList.add("bi", proyecto.esConIA ? ICONO_PROYECTO_CON_IA : ICONO_PROYECTO_PERSONAL);
    icono.setAttribute("aria-hidden", "true");
    return icono;
}
