const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Capturar valores ingresados
  const usuario = document.getElementById("usuario").value;
  const password = document.getElementById("password").value;

  // Guardar en localStorage
  localStorage.setItem("usuario", usuario);

  // Inicializar saldo si no existe
  if (!localStorage.getItem("saldo")) {
    localStorage.setItem("saldo", 50000);
  }

  // Redirigir al menú principal
  window.location.href = "menu.html";
});