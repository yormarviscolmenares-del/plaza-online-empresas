const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.textContent = open ? "Cerrar" : "Menú";
    menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.textContent = "Menú";
      menuBtn.setAttribute("aria-label", "Abrir menú");
    });
  });
}

const form = document.getElementById("form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const ambiente = document.getElementById("ambiente").value;
    const mensaje = document.getElementById("mensaje").value.trim();
    const subject = encodeURIComponent("Consulta mueblería — " + ambiente);
    const body = encodeURIComponent(
      "Nombre: " + nombre + "\nAmbiente: " + ambiente + "\n\n" + mensaje
    );
    const note = document.getElementById("note");
    if (note) note.textContent = "Se abre tu correo para enviar la consulta.";
    window.location.href = "mailto:jorgeltorres68232@gmail.com?subject=" + subject + "&body=" + body;
  });
}
