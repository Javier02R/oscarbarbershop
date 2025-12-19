

import { db } from "./firebase.js";
import {
  collection,
  getDocs,
  addDoc,
  query,
  where
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const horariosDiv = document.querySelector(".horarios");
const fechaSelect = document.getElementById("fecha");
const modal = document.getElementById("modalReserva");
const modalHora = document.getElementById("modalHora");
const nombreInput = document.getElementById("nombre");
const telefonoInput = document.getElementById("telefono");
const btnCancelar = document.getElementById("cancelar");
const btnConfirmar = document.getElementById("confirmar");

let horaSeleccionada = null;
let fechaSeleccionada = null;

// Generar horas de 7:00 a 23:00
function generarHoras() {
  const horas = [];
  for (let h = 7; h < 23; h++) {
    const inicio = h.toString().padStart(2, "0") + ":00";
    const fin = (h + 1).toString().padStart(2, "0") + ":00";
    horas.push(`${inicio} - ${fin}`);
  }
  return horas;
}

const HORAS = generarHoras();

// Cargar horarios desde Firestore
async function cargarHorarios(fecha) {
  horariosDiv.innerHTML = "";

  const q = query(
    collection(db, "citas"),
    where("fecha", "==", fecha)
  );

  const snapshot = await getDocs(q);
  const reservadas = [];

  snapshot.forEach(doc => {
    reservadas.push(doc.data().hora);
  });

  HORAS.forEach(hora => {
    const div = document.createElement("div");
    div.classList.add("hora");

    if (reservadas.includes(hora)) {
      div.classList.add("reservado");
      div.innerText = `${hora}\nReservado`;
    } else {
      div.classList.add("disponible");
      div.innerText = hora;
      div.addEventListener("click", () => abrirModal(fecha, hora));
    }

    horariosDiv.appendChild(div);
  });
}

// Reservar cita
async function reservarCita(fecha, hora) {
  const nombre = prompt("Ingresa tu nombre");
  const telefono = prompt("Ingresa tu teléfono");

  if (!nombre || !telefono) {
    alert("Debes completar los datos");
    return;
  }

  await addDoc(collection(db, "citas"), {
    fecha,
    hora,
    nombre,
    telefono,
    estado: "reservado",
    createdAt: new Date()
  });

  alert("Cita reservada correctamente");
  cargarHorarios(fecha);
}

function abrirModal(fecha, hora) {
  fechaSeleccionada = fecha;
  horaSeleccionada = hora;

  modalHora.innerText = `${fecha} • ${hora}`;
  nombreInput.value = "";
  telefonoInput.value = "";

  modal.classList.remove("hidden");
}

btnCancelar.addEventListener("click", () => {
  modal.classList.add("hidden");
});

btnConfirmar.addEventListener("click", async () => {
  const nombre = nombreInput.value.trim();
  const telefono = telefonoInput.value.trim();

  if (!nombre || !telefono) {
    alert("Completa todos los campos");
    return;
  }

  await addDoc(collection(db, "citas"), {
    fecha: fechaSeleccionada,
    hora: horaSeleccionada,
    nombre,
    telefono,
    estado: "reservado",
    createdAt: new Date()
  });

  modal.classList.add("hidden");
  cargarHorarios(fechaSeleccionada);
});


// Cambio de fecha
fechaSelect.addEventListener("change", () => {
  cargarHorarios(fechaSelect.value);
});

// Inicial
cargarHorarios(fechaSelect.value);
