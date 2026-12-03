
// Update the footer year
const yearElement = document.querySelector("[data-year]");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Light and Dark Theme Toggle
const themeButton = document.querySelector("#theme-toggle");

// Load the saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.documentElement.setAttribute("data-theme", "light");
}

function updateThemeButton() {
  const currentTheme =
    document.documentElement.getAttribute("data-theme");

  if (currentTheme === "light") {
    themeButton.textContent = "🌙 Dark Mode";
    themeButton.setAttribute("aria-label", "Switch to dark mode");
  } else {
    themeButton.textContent = "☀️ Light Mode";
    themeButton.setAttribute("aria-label", "Switch to light mode");
  }
}

// Update button when the page loads
if (themeButton) {
  updateThemeButton();

  themeButton.addEventListener("click", function () {
    const currentTheme =
      document.documentElement.getAttribute("data-theme");

    if (currentTheme === "light") {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("portfolio-theme", "light");
    }

    updateThemeButton();
  });
}
