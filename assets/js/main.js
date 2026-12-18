const menuButton = document.querySelector("#menuToggle");
const siteMenu = document.querySelector("#siteMenu");

if (menuButton && siteMenu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    siteMenu.hidden = isOpen;
  });

  document.addEventListener("click", (event) => {
    if (!siteMenu.contains(event.target) && !menuButton.contains(event.target)) {
      siteMenu.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      siteMenu.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

const dateField = document.querySelector("#currentDate");
if (dateField) {
  dateField.textContent = new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(new Date());
}