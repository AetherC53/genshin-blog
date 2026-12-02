// Mobile menu: the hamburger button opens and closes the navigation.
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#primary-nav");

function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", function () {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

// Close the menu after choosing a section, and when the window grows to desktop size
siteNav.addEventListener("click", function (event) {
  if (event.target.closest("a")) {
    setMenu(false);
  }
});

window.matchMedia("(min-width: 768px)").addEventListener("change", function (event) {
  if (event.matches) {
    setMenu(false);
  }
});