// Firebase v10 (modular)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAIMRj5Q0XxWmwIDWTCQhMMaJrNKnxNZJM",
  authDomain: "senai-bloom.firebaseapp.com",
  projectId: "senai-bloom",
  storageBucket: "senai-bloom.firebasestorage.app",
  messagingSenderId: "800360934115",
  appId: "1:800360934115:web:7543005dab5bed67e173d6",
  measurementId: "G-DJZG9Q2K2G"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// deixa global
window.db = db;
window.ref = ref;
window.push = push;
window.onValue = onValue;