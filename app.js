const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function updateToggleLabel(theme) {
  themeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}

const initialTheme = root.getAttribute("data-theme") || "light";
updateToggleLabel(initialTheme);

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateToggleLabel(next);
});
