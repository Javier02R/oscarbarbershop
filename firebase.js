import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBqTffHHU8itMSh5WHG3mzKAsvFfeUIgYM",
  authDomain: "oscarbarbershop-35d7c.firebaseapp.com",
  projectId: "oscarbarbershop-35d7c",
  storageBucket: "oscarbarbershop-35d7c.firebasestorage.app",
  messagingSenderId: "577162655614",
  appId: "1:577162655614:web:ad23b9a34269af5425652f"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);


