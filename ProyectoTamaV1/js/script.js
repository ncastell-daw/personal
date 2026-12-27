document.addEventListener("DOMContentLoaded", () => {
    const checkboxes = document.querySelectorAll('input[type="checkbox"][name="tama-check"]');

    checkboxes.forEach(checkbox => {
        // Recupera el estado guardado al abrir la página
        const estadoGuardado = localStorage.getItem(checkbox.id);
        if (estadoGuardado === "true") {
            checkbox.checked = true;
        }

        // Guarda el estado cada vez que haces clic
        checkbox.addEventListener("change", () => {
            localStorage.setItem(checkbox.id, checkbox.checked);
        });
    });
});