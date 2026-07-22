// --- Lógica de la página principal ---

// Esperamos a que todo el documento HTML esté completamente cargado
document.addEventListener("DOMContentLoaded", function () {
    // Buscamos el botón "¡Vamos a practicar!" por su ID
    const botonPracticar = document.getElementById("btn-practicar");

    // Función que se ejecutará al hacer clic en el botón
    function iniciarJuego() {
        alert("¡Prepárate! Estamos listos para comenzar los retos matemáticos. 🎯");
        // Cuando exista 'juego.html' se puede habilitar la redirección:
         window.location.href = "juego.html";
    }

    // Si el botón existe, le asignamos el listener; si no, mostramos una advertencia
    if (botonPracticar) {
        botonPracticar.addEventListener("click", iniciarJuego);
    } else {
        console.warn("Botón con id 'btn-practicar' no encontrado en el DOM.");
    }
});