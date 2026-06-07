// =========================
// ELEMENTOS DEL FORMULARIO
// =========================
const formulario = document.getElementById("formulario");
const numero = document.getElementById("numero");
const fechaVenta = document.getElementById("fechaVenta");
const fechaViaje = document.getElementById("fechaViaje");
const horario = document.getElementById("horario");
const origen = document.getElementById("origen");
const destino = document.getElementById("destino");
const chofer = document.getElementById("chofer");
const vehiculo = document.getElementById("vehiculo");
const importe = document.getElementById("importe");
const medioPago = document.getElementById("medioPago");
const comision = document.getElementById("comision");

const tabla = document.getElementById("tabla");
const tv = document.getElementById("tv");
const tc = document.getElementById("tc");
const resumen = document.getElementById("resumen");
const ocupacion = document.getElementById("ocupacion");

const filtroFecha = document.getElementById("filtroFecha");
const filtroBoleto = document.getElementById("filtroBoleto");

// =========================
// PARADAS
// =========================
const paradas = [
  "Santa Elena",
  "Quebracho",
  "Vizcacheras",
  "El Solar",
  "Hernandarias",
  "Meyer",
  "Emp. HSK",
  "HSK",
  "El Pingo",
  "Emp. Ruta 12",
  "Cerrito",
  "La Picada",
  "Paraná"
];

function cargarParadas() {
  origen.innerHTML = '<option value="">Origen</option>';
  destino.innerHTML = '<option value="">Destino</option>';

  paradas.forEach(parada => {
    origen.innerHTML += `<option value="${parada}">${parada}</option>`;
    destino.innerHTML += `<option value="${parada}">${parada}</option>`;
  });
}

// =========================
// DATOS
// =========================
let boletos = JSON.parse(localStorage.getItem("boletos")) || [];

// =========================
// COMISIÓN
// =========================
importe.addEventListener("input", () => {
  const valor = parseFloat(importe.value) || 0;
  comision.value = (valor * 0.10).toFixed(2);
});

// =========================
// GUARDAR BOLETO
// =========================
formulario.addEventListener("submit", e => {
  e.preventDefault();

  if (origen.value === destino.value) {
    alert("Origen y destino no pueden ser iguales.");
    return;
  }

  boletos.push({
    numero: numero.value,
    fechaVenta: fechaVenta.value,
    fechaViaje: fechaViaje.value,
    horario: horario.value,
    origen: origen.value,
    destino: destino.value,
    chofer: chofer.value,
    vehiculo: vehiculo.value,
    importe: parseFloat(importe.value) || 0,
    medioPago: medioPago.value,
    comision: parseFloat(comision.value) || 0
  });

  guardar();

  formulario.reset();
  comision.value = "";
});

// =========================
// GUARDAR LOCALSTORAGE
// =========================
function guardar() {
  localStorage.setItem("boletos", JSON.stringify(boletos));
  render();
}

// =========================
// ELIMINAR
// =========================
function eliminar(i) {
  boletos.splice(i, 1);
  guardar();
}

// =========================
// RENDER
// =========================
function render() {
  let totalV = 0;
  let totalC = 0;

  tabla.innerHTML = "";

  boletos.forEach((b, i) => {
    totalV += b.importe;
    totalC += b.comision;

    tabla.innerHTML += `
      <tr>
        <td>${b.numero}</td>
        <td>${b.fechaVenta}</td>
        <td>${b.fechaViaje}</td>
        <td>${b.horario}</td>
        <td>${b.origen}</td>
        <td>${b.destino}</td>
        <td>${b.chofer}</td>
        <td>${b.vehiculo}</td>
        <td>$${b.importe.toLocaleString("es-AR")}</td>
        <td>${b.medioPago}</td>
        <td>$${b.comision.toLocaleString("es-AR")}</td>
        <td>
          <button onclick="eliminar(${i})">X</button>
        </td>
      </tr>
    `;
  });

  tv.textContent = totalV.toLocaleString("es-AR");
  tc.textContent = totalC.toLocaleString("es-AR");
}

// =========================
// FILTROS
// =========================
function filtrar() {
  const fecha = filtroFecha.value.toLowerCase();
  const boleto = filtroBoleto.value.toLowerCase();

  document.querySelectorAll("#tabla tr").forEach(fila => {
    const texto = fila.innerText.toLowerCase();

    fila.style.display =
      texto.includes(fecha) && texto.includes(boleto)
        ? ""
        : "none";
  });
}

function mostrarTodos() {
  filtroFecha.value = "";
  filtroBoleto.value = "";

  document.querySelectorAll("#tabla tr").forEach(fila => {
    fila.style.display = "";
  });
}

// =========================
// INICIO
// =========================
document.addEventListener("DOMContentLoaded", () => {
  cargarParadas();
  render();
});

// Para que funcionen los botones HTML
window.eliminar = eliminar;
window.filtrar = filtrar;
window.mostrarTodos = mostrarTodos;