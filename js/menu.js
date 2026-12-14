// Abre y cierra el menú de navegación en pantallas pequeñas.
const botonMenu = document.querySelector('[aria-controls="menu-principal"]');
const menuPrincipal = document.getElementById("menu-principal");

if (botonMenu && menuPrincipal) {
  botonMenu.addEventListener("click", () => {
    const estaAbierto = botonMenu.getAttribute("aria-expanded") === "true";
    botonMenu.setAttribute("aria-expanded", String(!estaAbierto));
    menuPrincipal.classList.toggle("hidden", estaAbierto);
    menuPrincipal.classList.toggle("flex", !estaAbierto);
  });

  // Al elegir una sección, el menú móvil vuelve a quedar plegado.
  menuPrincipal.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      botonMenu.setAttribute("aria-expanded", "false");
      menuPrincipal.classList.add("hidden");
      menuPrincipal.classList.remove("flex");
    });
  });
}
