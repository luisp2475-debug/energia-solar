// Buscar el párrafo donde aparecerá la simulación
const resumen = document.getElementById("resumen-simulacion");

// Recuperar los datos guardados en la calculadora
const potencia = sessionStorage.getItem("potenciaSolar");
const costo = sessionStorage.getItem("costoSolar");
const ahorro = sessionStorage.getItem("ahorroSolar");

// Comprobar que existan los tres datos
if (potencia !== null && costo !== null && ahorro !== null) {

    // Mostrar los valores recuperados
    resumen.textContent =
        "Tu última simulación: potencia estimada de " +
        potencia + " kW. Costo estimado: $" +
        costo + ". Ahorro estimado por cada 30 días: $" +
        ahorro + ".";

} else {

    // Orientar al visitante cuando no hay una simulación guardada
    resumen.textContent =
        "Visita Calculadora para estimar tu sistema solar.";
}

// Buscar el formulario y el párrafo de confirmación
const formularioContacto = document.getElementById("formulario-contacto");
const mensajeContacto = document.getElementById("mensaje-contacto");

// Preparar la solicitud al enviar el formulario
function prepararSolicitud(evento) {
    // Evitar que la página se recargue
    evento.preventDefault();

    // Leer los datos escritos por el visitante
    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const ciudad = document.getElementById("ciudad").value;

    // Mostrar una confirmación local
    mensajeContacto.textContent =
        "Hola, " + nombre +
        ". Preparaste una solicitud de asesoría para " + ciudad +
        " con el correo " + correo +
        ". Pronto nos pondremos en contacto contigo.";
}

// Conectar el envío del formulario con la función
formularioContacto.addEventListener("submit", prepararSolicitud);