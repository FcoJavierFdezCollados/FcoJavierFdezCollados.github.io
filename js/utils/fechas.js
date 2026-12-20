const formateadorMesAnio = new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric", timeZone: "UTC" });

function formatearMesAnio(fecha) {
    const texto = formateadorMesAnio.format(new Date(fecha));
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function formatearPeriodo(fechaInicio, fechaFin) {
    const inicio = formatearMesAnio(fechaInicio);
    const fin = fechaFin ? formatearMesAnio(fechaFin) : "Actualidad";
    return inicio === fin ? inicio : `${inicio} – ${fin}`;
}
