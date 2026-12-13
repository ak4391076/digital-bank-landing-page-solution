const background = document.querySelectorAll<HTMLElement>(
  'a[href="#main"], main, footer',
);
const navMenu = document.getElementById("nav-menu");
const toggleBtn = document.getElementById("nav-toggle");
const desktopQuery = window.matchMedia("(min-width: 48rem)");

const isOpen = () => navMenu?.dataset.state === "open";

const setMenuOpen = (open: boolean) => {
  if (!navMenu || !toggleBtn) return;
  navMenu.dataset.state = open ? "open" : "closed";
  toggleBtn.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("overflow-hidden", open);

  background.forEach((element) => {
    element.inert = open;
  });
};

toggleBtn?.addEventListener("click", () => setMenuOpen(!isOpen()));

// Close when a link or the dark overlay (the nav itself) is clicked
navMenu?.addEventListener("click", (e) => {
  if (
    e.target === navMenu ||
    (e.target instanceof Element && e.target.closest("a"))
  ) {
    setMenuOpen(false);
  }
});

// Escape closes the menu and returns focus to the toggle
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isOpen()) {
    setMenuOpen(false);
    toggleBtn?.focus();
  }
});

// Growing past the md breakpoint resets the menu and releases the scroll lock
desktopQuery.addEventListener("change", (e) => {
  if (e.matches) setMenuOpen(false);
});
