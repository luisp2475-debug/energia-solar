// Buscar los espacios de accesos y explicaciones en Inicio
const contenedorAccesos = document.getElementById("accesos-servicios");
const contenedorServicios = document.getElementById("servicios");

// Guardar los datos de cada servicio
const servicios = {
    S001: {
        destino: "asesoria",
        nombre: "Asesoría solar",
        imagen: "imagenes/asesoria-solar.png",
        descripcion:
            "Te orientamos sobre el uso de energía solar y revisamos " +
            "las necesidades de tu hogar o negocio."
    },

    S002: {
        destino: "instalacion",
        nombre: "Suministro e instalación de sistemas solares",
        imagen: "imagenes/instalacion-solar.png",
        descripcion:
            "Suministramos e instalamos sistemas solares " +
            "según las necesidades del cliente."
    },

    S003: {
        destino: "plan-ahorros",
        nombre: "Plan de pago con ahorros",
        imagen: "imagenes/plan-ahorros.png",
        descripcion:
            "Realiza un pago inicial del 50 % de la instalación y " +
            "cubre el saldo con los ahorros estimados de energía, " +
            "sin intereses. Consulta una estimación en Calculadora."
    },

    S004: {
        destino: "interventoria",
        nombre: "Interventoría de sistemas solares",
        imagen: "imagenes/interventoria-solar.png",
        descripcion:
            "Ofrecemos seguimiento y revisión técnica de proyectos " +
            "de instalación de sistemas solares."
    }
};

// Crear una tarjeta con fotografía y enlace
function crearAcceso(servicio) {
    const tarjeta = document.createElement("section");
    tarjeta.classList.add("tarjeta");

    // Crear la fotografía, como en el ejercicio PRODUCTOS
    const imagen = document.createElement("img");
    imagen.src = servicio.imagen;
    imagen.alt = "Ilustración del servicio: " + servicio.nombre;
    imagen.classList.add("imagen-servicio");

    // Crear el nombre del servicio
    const nombre = document.createElement("h3");
    nombre.textContent = servicio.nombre;

    // Crear el enlace a su explicación
    const enlace = document.createElement("a");
    enlace.textContent = "Más información";
    enlace.href = "#" + servicio.destino;

    // Insertar los elementos en su orden de aparición
    tarjeta.appendChild(imagen);
    tarjeta.appendChild(nombre);
    tarjeta.appendChild(enlace);

    return tarjeta;
}

// Crear el bloque que explica un servicio
function crearDetalle(servicio) {
    const tarjeta = document.createElement("section");
    tarjeta.classList.add("tarjeta");

    // Identificar el destino del enlace Más información
    tarjeta.id = servicio.destino;

    const nombre = document.createElement("h3");
    nombre.textContent = servicio.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = servicio.descripcion;

    tarjeta.appendChild(nombre);
    tarjeta.appendChild(descripcion);

    return tarjeta;
}

// Recorrer los servicios y mostrar sus dos bloques
function mostrarServicios() {
    for (const clave in servicios) {
        const servicio = servicios[clave];

        const acceso = crearAcceso(servicio);
        const detalle = crearDetalle(servicio);

        contenedorAccesos.appendChild(acceso);
        contenedorServicios.appendChild(detalle);
    }
}

// Iniciar la generación cuando el documento esté listo
document.addEventListener("DOMContentLoaded", mostrarServicios);