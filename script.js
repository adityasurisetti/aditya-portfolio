// Typing effect for name
const text = "Aditya";
let index = 0;

function typeEffect() {
  const span = document.querySelector(".hero h2 span");
  if (index < text.length) {
    span.textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, 150);
  }
}

// Trigger typing when page loads
window.addEventListener("load", () => {
  const span = document.querySelector(".hero h2 span");
  span.textContent = "";
  typeEffect();
});

// Scroll animation for sections
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.classList.add("show");
    } else {
      section.classList.remove("show");
    }
  });
});
// Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  toggleBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});
