// Buscar el contenedor que dejamos en index.html
const contenedorServicios = document.getElementById("servicios");

// Guardar los datos de los servicios, como en el ejercicio PRODUCTOS
const servicios = {
    S001: {
        nombre: "Asesoría solar",
        descripcion:
            "Te orientamos sobre el uso de energía solar en tu hogar o negocio."
    },

    S002: {
        nombre: "Suministro e instalación de sistemas solares",
        descripcion:
            "Suministramos e instalamos sistemas solares según las necesidades del cliente."
    },

    S003: {
        nombre: "Plan de pago con ahorros",
        descripcion:
            "Paga el 50 % al inicio y cubre el saldo con los ahorros estimados de energía."
    }
};

// Crear una tarjeta usando los datos de un servicio
function crearTarjeta(servicio) {
    // Crear el bloque de la tarjeta y asignarle una clase
    const tarjeta = document.createElement("section");
    tarjeta.classList.add("tarjeta");

    // Crear el título con el nombre del servicio recibido
    const nombre = document.createElement("h3");
    nombre.textContent = servicio.nombre;

    // Crear el párrafo con la descripción del servicio recibido
    const descripcion = document.createElement("p");
    descripcion.textContent = servicio.descripcion;

    // Colocar el título y el párrafo dentro de la tarjeta
    tarjeta.appendChild(nombre);
    tarjeta.appendChild(descripcion);

    // Entregar la tarjeta creada
    return tarjeta;
}

// Recorrer los servicios y mostrar una tarjeta por cada uno
function mostrarServicios() {
    for (const clave in servicios) {
        // Obtener el servicio correspondiente a la clave actual
        const servicio = servicios[clave];

        // Crear su tarjeta
        const tarjeta = crearTarjeta(servicio);

        // Agregar la tarjeta al contenedor de Inicio
        contenedorServicios.appendChild(tarjeta);
    }
}

// Mostrar las tarjetas cuando el HTML termine de cargarse
document.addEventListener("DOMContentLoaded", mostrarServicios);