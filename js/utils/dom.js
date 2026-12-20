export function buscarElemento(selector, contenedor = document) {
    const elemento = contenedor.querySelector(selector);

    if (!elemento) {
        throw new Error(`No existe ningún elemento con el selector "${selector}"`);
    }

    return elemento;
}

export function clonarTemplate(idTemplate) {
    const template = buscarElemento(`#${idTemplate}`);
    return template.content.firstElementChild.cloneNode(true);
}
