(() => {
    const prefiereTemaOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
    let temaGuardado = null;

    try {
        temaGuardado = localStorage.getItem("tema");
    } catch {
        // El navegador tiene bloqueado localStorage: se usa el tema del sistema
    }

    const tema = temaGuardado ?? (prefiereTemaOscuro ? "dark" : "light");
    const html = document.documentElement;
    html.classList.remove("light", "dark");
    html.classList.add(tema);
    html.dataset.bsTheme = tema;
})();
