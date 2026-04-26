const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const dashboard = document.getElementById("dashboard");
const logoutBtn = document.getElementById("logoutBtn");
const userDisplay = document.getElementById("userDisplay");
const loginDate = document.getElementById("loginDate");

const VALID_USER = "admin";
const VALID_PASSWORD = "123456";

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === VALID_USER && password === VALID_PASSWORD) {
    message.textContent = "✔ Inicio de sesión exitoso";
    message.className = "message success";

    // Mostrar dashboard
    form.classList.add("hidden");
    dashboard.classList.remove("hidden");

    // Mostrar usuario
    userDisplay.textContent = username;

    // Mostrar fecha
    const now = new Date();
    loginDate.textContent = now.toLocaleString();
    
  } else {
    message.textContent = "❌ Usuario o contraseña incorrectos";
    message.className = "message error";
  }
});

logoutBtn.addEventListener("click", function () {
  form.reset();
  form.classList.remove("hidden");
  dashboard.classList.add("hidden");

  message.textContent = "Sesión cerrada correctamente";
  message.className = "message success";
});