// script/login.js
import { auth } from "script/firebaseConfig.js";
import { signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("✅ Login successful!");
    window.location.href = "../index.html";
  } catch (error) {
    alert("❌ " + error.message);
  }
});

onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "../index.html";
  }
});
