// === Fundo com partículas douradas ===
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    color: { value: "#d4af37" },
    shape: { type: "circle" },
    opacity: { value: 0.5, random: true },
    size: { value: 3, random: true },
    move: { enable: true, speed: 1.2, direction: "none", random: true, out_mode: "out" }
  },
  interactivity: {
    detect_on: "canvas",
    events: { onhover: { enable: false }, onclick: { enable: false } },
    modes: {}
  },
  retina_detect: true
});

// === Transição automática para os links ===
document.addEventListener("DOMContentLoaded", () => {
  const intro = document.querySelector(".intro");
  const links = document.querySelector(".links-section");

  setTimeout(() => {
    intro.style.opacity = 0;
    intro.style.transition = "opacity 1.5s ease";

    setTimeout(() => {
      intro.style.display = "none";
      links.style.display = "flex";
      links.style.opacity = 0;
      links.style.transition = "opacity 1.5s ease";
      setTimeout(() => (links.style.opacity = 1), 50);
    }, 1500);
  }, 3000);
});
