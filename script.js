const ModoEscuro = document.getElementById('theme-toggle');

ModoEscuro.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  const isDark = document.body.classList.contains('dark-mode');

  if (isDark) {
    ModoEscuro.textContent = isDark ? idiomas[i].temaClaro : idiomas[i].tema;
  }
});

const idiomas = [
  { l1: "primeiro nome", l2: "segundo nome", l3: "número de telefone", l4: "Seu E-mail", l5: "cartão de crédito", titulo: "formulario", b1: "Entrar", b2: "Apagar", btn: "🌐 PT", tema: "🌙 Modo Escuro", temaClaro: "☀️ Modo Claro" },

{ l1: "First Name", l2: "Last Name", l3: "Phone Number", l4: "Your Email", l5: "Credit Card", titulo: "Form", b1: "Submit", b2: "Clear", btn: "🌐 EN", tema: "🌙 Dark Mode", temaClaro: "☀️ Light Mode" },

{ l1: "Primer Nombre", l2: "Apellido", l3: "Número de Teléfono", l4: "Tu Correo", l5: "Tarjeta de Crédito", titulo: "Formulario", b1: "Entrar", b2: "Borrar", btn: "🌐 ES", tema: "🌙 Modo Oscuro", temaClaro: "☀️ Modo Claro" }
];

let i = 0;
document.getElementById("lang-toggle").addEventListener("click", () => {
  i = (i + 1) % 3;
  const t = idiomas[i];
  ["l1", "l2", "l3", "l4", "l5", "titulo", "b1", "b2"].forEach(id => {
    document.getElementById(id).textContent = t[id];
  });
  document.getElementById("lang-toggle").textContent = t.btn;

  const isDark = document.body.classList.contains('dark-mode');
  document.getElementById("theme-toggle").textContent = isDark ? t.temaClaro : t.tema;
   


});