// Buscar el formulario y el párrafo de resultados
const formulario = document.getElementById("formulario-calculadora");
const resultado = document.getElementById("resultado");

// Ejecutar los cálculos al enviar el formulario
function calcular(evento) {
    // Evitar que el formulario recargue la página
    evento.preventDefault();

    // Leer los datos ingresados en los tres campos
    const consumo = document.getElementById("consumo").value;
    const dias = document.getElementById("dias").value;
    const factura = document.getElementById("factura").value;

    // Comprobar que los tres valores sean positivos
    if (consumo > 0 && dias > 0 && factura > 0) {

        // Definir los supuestos educativos del simulador
        const horas = 8;
        const factor = 0.80;
        const precioPorKw = 6000000;

        // Calcular el consumo promedio diario
        const consumoDiario = consumo / dias;

        // Estimar el 40 % que se busca cubrir durante las horas solares
        const consumoDuranteElSol = consumoDiario * 0.40;

        // Agregar generación equivalente al 10 % del consumo diario
        const generacionAdicional = consumoDiario * 0.10;

        // Sumar las dos partes de la generación objetivo
        const generacionObjetivo =
            consumoDuranteElSol + generacionAdicional;

        // Estimar la potencia con las horas y el factor acordados
        const potencia = generacionObjetivo / (horas * factor);

        // Calcular el costo, el anticipo y el saldo
        const costo = potencia * precioPorKw;
        const anticipo = costo * 0.50;
        const saldo = costo - anticipo;

        // Estimar el ahorro del período de la factura
        const ahorroPeriodo = factura * 0.50;

        // Expresar el ahorro en un mes de referencia de 30 días
        const ahorroMensual = ahorroPeriodo / dias * 30;

        // Calcular el plazo destinando todo el ahorro al saldo
        const meses = saldo / ahorroMensual;

        // Guardar resultados para recuperarlos en Contacto
        // Guardar la potencia con formato para mostrarla en Contacto
sessionStorage.setItem("potenciaSolar", potencia.toLocaleString());

// Guardar el costo con separadores para facilitar su lectura
sessionStorage.setItem("costoSolar", costo.toLocaleString());

// Guardar el ahorro con formato y evitar los decimales largos visibles
sessionStorage.setItem("ahorroSolar", ahorroMensual.toLocaleString());

        // Mostrar los resultados debajo del formulario
        resultado.textContent =
            "Consumo diario: " +
            consumoDiario.toLocaleString() + " kWh. " +

            "Consumo estimado en horas solares: " +
            consumoDuranteElSol.toLocaleString() + " kWh diarios. " +

            "Generación adicional objetivo: " +
            generacionAdicional.toLocaleString() + " kWh diarios. " +

            "Generación total objetivo: " +
            generacionObjetivo.toLocaleString() + " kWh diarios. " +

            "Potencia estimada: " +
            potencia.toLocaleString() + " kW. " +

            "Costo estimado: $" +
            costo.toLocaleString() + ". " +

            "Pago inicial del 50 %: $" +
            anticipo.toLocaleString() + ". " +

            "Saldo pendiente: $" +
            saldo.toLocaleString() + ". " +

            "Ahorro estimado por cada 30 días: $" +
            ahorroMensual.toLocaleString() + ". " +

            "Plazo aproximado: " +
            meses.toLocaleString() + " meses, sin intereses. " +

            "El último pago cubre el saldo restante. " +
            "Al completar el pago de la instalación, " +
            "terminan las cuotas de este plan. " +

            "Simulación educativa con 8 horas, factor 0,80 " +
            "y ahorro monetario supuesto del 50 %. " +
            "La generación adicional no garantiza excedentes reales.";

    } else {
        // Indicar que se deben corregir los datos
        resultado.textContent =
            "Ingresa valores mayores que cero en los tres campos.";
    }
}

// Ejecutar calcular cuando el visitante envíe el formulario
formulario.addEventListener("submit", calcular);