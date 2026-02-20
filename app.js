// FUNCIÓN PRINCIPAL
function obtenerUbicacion() {
    const resultado = document.getElementById("resultado");

    // 1. revisamos si ya hay datos guardados en LocalStorage
    const ubicacionGuardada = localStorage.getItem("miUbicacion");

    if (ubicacionGuardada) {
        // 2 SI hay datos → los mostramos directamente (sin pedir GPS)
        const datos = JSON.parse(ubicacionGuardada); // convertir texto → objeto
        mostrarResultado(datos, "cache");

    } else {
        // 3️ NO hay datos → pedimos la ubicación al GPS del navegador
        resultado.style.display = "block";
        resultado.className = "";
        resultado.textContent = "Obteniendo ubicación GPS...";

        navigator.geolocation.getCurrentPosition(
            function(posicion) {
                //  El usuario aceptó → guardamos y mostramos
                const datos = {
                    latitud: posicion.coords.latitude,
                    longitud: posicion.coords.longitude
                };

                // Guardar en LocalStorage (como texto JSON)
                localStorage.setItem("miUbicacion", JSON.stringify(datos));

                mostrarResultado(datos, "gps");
            },
            function(error) {
                // El usuario rechazó o hubo un error
                resultado.style.display = "block";
                resultado.textContent = " Error: " + error.message;
            }
        );
    }
}

// FUNCIÓN para mostrar en pantalla
function mostrarResultado(datos, fuente) {
    const resultado = document.getElementById("resultado");
    resultado.style.display = "block";

    if (fuente === "gps") {
        resultado.className = "desde-gps";
        resultado.innerHTML = `
            <strong> Ubicación obtenida desde el GPS</strong><br><br>
            Latitud: ${datos.latitud}<br>
            Longitud: ${datos.longitud}
        `;
    } else {
        resultado.className = "desde-cache";
        resultado.innerHTML = `
            <strong> Ubicación cargada desde LocalStorage</strong><br><br>
            Latitud: ${datos.latitud}<br>
            Longitud: ${datos.longitud}
        `;
    }
}

// FUNCIÓN para limpiar el LocalStorage (para probar de nuevo)
function limpiarStorage() {
    localStorage.removeItem("miUbicacion");
    const resultado = document.getElementById("resultado");
    resultado.style.display = "block";
    resultado.className = "";
    resultado.textContent = "Cache limpiado. El próximo clic pedirá el GPS.";
}