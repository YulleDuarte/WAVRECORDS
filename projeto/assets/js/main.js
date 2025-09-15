// Ativar animação de entrada
window.addEventListener("load", () => {
  document.querySelector("header").classList.add("loaded");
});

function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}