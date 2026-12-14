// Theme toggle
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light" || savedTheme === "dark") {
  document.documentElement.dataset.theme = savedTheme;
}

function updateThemeToggle() {
  const isLight = document.documentElement.dataset.theme === "light";
  const nextTheme = isLight ? "dark" : "light";

  themeToggle.textContent = `${nextTheme === "light" ? "Light" : "Dark"} mode`;
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
}

updateThemeToggle();

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "light" ? "dark" : "light";

  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("portfolio-theme", nextTheme);
  updateThemeToggle();
});


// ScrollReveal animations
if (
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  typeof ScrollReveal !== "undefined"
) {
  // Set the default animation settings
  const reveal = ScrollReveal({
    distance: "30px",
    duration: 800,
    easing: "ease",
    opacity: 0,
    reset: false
  });

  // Animate the About Me section
  reveal.reveal(".bio", {
    origin: "bottom"
  });

  // Animate the Education section
  reveal.reveal(".education", {
    origin: "bottom",
    delay: 100
  });

  // Animate the Fun Facts section
  reveal.reveal(".fun-facts", {
    origin: "bottom",
    delay: 100
  });

  // Animate the Skills and Certifications sections
  reveal.reveal(".skills-certifications", {
    origin: "bottom",
    delay: 100
  });

  // Animate the project cards
  reveal.reveal(".project-card", {
    origin: "bottom",
    interval: 150
  });

  // Animate the Contact section
  reveal.reveal(".contact", {
    origin: "bottom",
    delay: 100
  });

  // Animate the NASA and Water Rescue case-study sections
  reveal.reveal(".case-study-content", {
    origin: "bottom",
    interval: 150
  });

  // Animate the case-study headers
  reveal.reveal(".case-study-header", {
    origin: "bottom",
    delay: 100
  });

  // Animate the case-study project links
  reveal.reveal(".case-study-actions", {
    origin: "bottom",
    delay: 100
  });
}