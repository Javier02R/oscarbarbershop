console.log("ADMIN.JS CARGADO");

import { auth, db } from "../firebase.js";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  collection,
  getDocs,
  query,
  where,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", () => {

  // =======================
  // ELEMENTOS DEL DOM
  // =======================
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const btnLogin = document.getElementById("login");
  const panel = document.getElementById("panel");
  const fechaAdmin = document.getElementById("fechaAdmin");
  const lista = document.getElementById("listaCitas");

  // =======================
  // LOGIN
  // =======================
  btnLogin.addEventListener("click", async () => {
    console.log("CLICK LOGIN");

    try {
      await signInWithEmailAndPassword(
        auth,
        email.value,
        password.value
      );
    } catch (e) {
      console.error(e);
      alert("Credenciales incorrectas");
    }
  });

  // =======================
  // ESTADO AUTH
  // =======================
  onAuthStateChanged(auth, user => {
    console.log("AUTH STATE:", user);

    if (user) {
      panel.style.display = "block";
    } else {
      panel.style.display = "none";
    }
  });

  // =======================
  // CARGAR CITAS
  // =======================
  if (fechaAdmin) {
  fechaAdmin.addEventListener("change", () => {
    cargarCitas(fechaAdmin.value);
  });
} else {
  console.error("❌ No existe #fechaAdmin en el HTML");
}

  async function cargarCitas(fecha) {
    console.log("BUSCANDO CITAS PARA:", fecha);
    lista.innerHTML = "";

    const q = query(
      collection(db, "citas"),
      where("fecha", "==", fecha)
    );

    const snap = await getDocs(q);

    if (snap.empty) {
      lista.innerHTML = "";
      return;
    }

    snap.forEach(docu => {
      const c = docu.data();

      lista.innerHTML += `
        <div class="cita">
          <strong>${c.hora}</strong><br>
          ${c.nombre}<br>
          ${c.telefono}
          <button data-id="${docu.id}">❌</button>
        </div>
      `;
    });

    document.querySelectorAll(".cita button").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.id;
        if (!confirm("¿Cancelar esta cita?")) return;

        await deleteDoc(doc(db, "citas", id));
        cargarCitas(fecha);
      });
    });
  }

});
