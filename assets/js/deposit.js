// Recuperando datos de LS
const usuario = localStorage.getItem("usuario");
let saldo = localStorage.getItem("saldo");

// Pintar saludo en el DOM
let datosUsuario = document.getElementById("datos-cliente");
datosUsuario.innerHTML = `
  <p class="fw-bold">Usuario: ${usuario}</p>
  <p>Tu saldo es: $${saldo}</p>
`;

// Evento en el formulario
let formulario = document.getElementById("formulario");
formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  // Capturar monto
  let monto = document.getElementById("deposito").value;

  // Actualizar saldo
  saldo = parseFloat(saldo) + parseFloat(monto);

  // Mostrar mensaje
  alert(`Depósito exitoso, nuevo saldo: $${saldo}`);

  // Pintar saldo actualizado
  datosUsuario.innerHTML = `
    <p class="fw-bold">Usuario: ${usuario}</p>
    <p>Tu saldo es: $${saldo}</p>
  `;

  // Guardar en LS
  localStorage.setItem("saldo", saldo);
});