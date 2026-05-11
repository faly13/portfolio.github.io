const phrases = [
  "Développeur web spécialisé PHP",
  "Diplômé en Génie Informatique",
  "Master 1 en Télécommunications",
  "Passionné par Laravel"
];

const typed = document.getElementById("typed");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typed) {
    return;
  }

  const current = phrases[phraseIndex];

  if (!deleting) {
    typed.textContent = current.slice(0, charIndex + 1);
    charIndex += 1;

    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    typed.textContent = current.slice(0, charIndex - 1);
    charIndex -= 1;

    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typeLoop, deleting ? 35 : 70);
}

typeLoop();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.style.transitionDelay = `${index * 0.05}s`;
    entry.target.classList.add("visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.querySelectorAll(".skill-fill").forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });

    skillObserver.unobserve(entry.target);
  });
}, { threshold: 0.35 });

document.querySelectorAll(".skill-card").forEach((panel) => {
  skillObserver.observe(panel);
});

const navLinks = document.getElementById("navLinks");
const hamburger = document.getElementById("hamburger");
const navAnchors = Array.from(document.querySelectorAll(".site-nav a"));
const sections = navAnchors
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(open));
  });

  navAnchors.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    navAnchors.forEach((link) => {
      const targetId = link.getAttribute("href");
      link.classList.toggle("active", targetId === `#${entry.target.id}`);
    });
  });
}, { threshold: 0.45 });

sections.forEach((section) => {
  sectionObserver.observe(section);
});

const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const success = document.getElementById("formSuccess");

if (form && submitBtn && success) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "Envoi...";

    setTimeout(() => {
      success.style.display = "block";
      submitBtn.textContent = "Envoye";
      form.reset();

      setTimeout(() => {
        success.style.display = "none";
        submitBtn.disabled = false;
        submitBtn.textContent = "Envoyer";
      }, 2800);
    }, 900);
  });
}
