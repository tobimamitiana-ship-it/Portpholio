
// ANIMATION AU SCROLL

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach(el => revealObserver.observe(el));


// ANIMATION DES COMPETENCES

const skills = document.querySelectorAll(".bar span");

const skillObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width =
          entry.target.getAttribute("data-width");

        entry.target.style.width = width;
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

skills.forEach(skill => skillObserver.observe(skill));


// PARTICULES LUMINEUSES

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 55; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2 + 1,
    speed: Math.random() * 0.5 + 0.2
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.y -= p.speed;

    if (p.y < 0) {
      p.y = canvas.height;
      p.x = Math.random() * canvas.width;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = "#00f7ff";
    ctx.shadowBlur = 12;
    ctx.shadowColor = "#00f7ff";
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();


// EFFET 3D SUR LES CARTES

document.querySelectorAll(".project-card, .skill-card")
.forEach(card => {

  card.addEventListener("touchstart", () => {
    card.style.transform = "scale(1.03)";
  });

  card.addEventListener("touchend", () => {
    card.style.transform = "";
  });

});
