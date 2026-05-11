// ===== VARIABLES GLOBALES =====
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const typedTextElement = document.getElementById('typed-text');
const typedProfileElement = document.getElementById('typed-profile');
const particlesContainer = document.getElementById('particles');

// ===== PHRASES POUR ANIMATION TYPÉE =====
const phrases = [
  "Développeur web spécialisé PHP",
  "Diplômé en Génie Informatique", 
  "Master 1 en Télécommunications",
  "Passionné par Laravel",
  "Créateur d'applications web"
];

const profilePhrases = [
  "Développeur web full-stack",
  "Expert PHP & Laravel",
  "Designer d'interfaces",
  "Architecte de bases de données"
];

// ===== ÉCRAN DE CHARGEMENT =====
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    initAnimations();
  }, 1500);
});

// ===== NAVIGATION =====
navToggle?.addEventListener('click', () => {
  navMenu?.classList.toggle('active');
  navToggle?.classList.toggle('active');
});

// Fermer le menu au clic sur un lien
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu?.classList.remove('active');
    navToggle?.classList.remove('active');
  });
});

// ===== NAVIGATION ACTIVE AU SCROLL =====
window.addEventListener('scroll', () => {
  // Navbar scrolled effect
  if (window.scrollY > 100) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }

  // Active section detection
  let current = '';
  const sections = document.querySelectorAll('section[id]');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.scrollY >= (sectionTop - 200)) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ===== ANIMATION TYPÉE =====
function typeWriter(element, phrases, speed = 100) {
  if (!element) return;
  
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentPhrase = '';

  function type() {
    currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
      element.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      element.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? speed / 2 : speed;

    if (!isDeleting && charIndex === currentPhrase.length) {
      typeSpeed = 2000; // Pause à la fin
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 500; // Pause avant nouvelle phrase
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

// ===== PARTICULES ANIMÉES =====
function createParticles() {
  if (!particlesContainer) return;

  const particleCount = 50;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Position aléatoire
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    
    // Taille aléatoire
    const size = Math.random() * 3 + 1;
    
    // Animation aléatoire
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
      position: absolute;
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      background: rgba(99, 102, 241, 0.6);
      border-radius: 50%;
      animation: float ${duration}s ${delay}s infinite ease-in-out;
      pointer-events: none;
    `;
    
    particlesContainer.appendChild(particle);
  }
}

// Ajouter l'animation float dans le CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes float {
    0%, 100% {
      transform: translateY(0px) translateX(0px);
      opacity: 0.6;
    }
    25% {
      transform: translateY(-20px) translateX(10px);
      opacity: 0.8;
    }
    50% {
      transform: translateY(-10px) translateX(-10px);
      opacity: 1;
    }
    75% {
      transform: translateY(-30px) translateX(5px);
      opacity: 0.4;
    }
  }
`;
document.head.appendChild(style);

// ===== ANIMATIONS AU SCROLL (INTERSECTION OBSERVER) =====
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.glass-card, .section-header, .hero-badge, .hero-content, .hero-visual');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
  });
}

// ===== BARRES DE PROGRESSION DES COMPÉTENCES =====
function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const progress = entry.target.dataset.progress;
        entry.target.style.width = progress + '%';
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  skillBars.forEach(bar => {
    bar.style.transition = 'width 1.5s ease';
    observer.observe(bar);
  });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        const offsetTop = target.offsetTop - 80;
        
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ===== EFFET PARALLAX SUR HERO =====
function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.5;
    
    heroBg.style.transform = `translateY(${parallax}px)`;
  });
}

// ===== ANIMATION DES CARTES DE PROJETS =====
function initProjectCards() {
  const projectCards = document.querySelectorAll('.project-card');
  
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-12px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(-8px) scale(1)';
    });
  });
}

// ===== CURSEUR PERSONNALISÉ (OPTIONNEL) =====
function initCustomCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid #6366f1;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: all 0.1s ease;
    transform: translate(-50%, -50%);
  `;
  
  const cursorFollower = document.createElement('div');
  cursorFollower.className = 'cursor-follower';
  cursorFollower.style.cssText = `
    position: fixed;
    width: 8px;
    height: 8px;
    background: #6366f1;
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: all 0.3s ease;
  `;
  
  document.body.appendChild(cursor);
  document.body.appendChild(cursorFollower);
  
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
      cursorFollower.style.left = e.clientX + 'px';
      cursorFollower.style.top = e.clientY + 'px';
    }, 100);
  });
  
  // Effet hover sur les éléments interactifs
  const interactiveElements = document.querySelectorAll('a, button, .project-card, .glass-card');
  
  interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
      cursor.style.borderColor = '#ec4899';
    });
    
    element.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.borderColor = '#6366f1';
    });
  });
}

// ===== DÉTECTION DE MOBILE =====
function isMobile() {
  return window.innerWidth <= 768;
}

// ===== INITIALISATION PRINCIPALE =====
function initAnimations() {
  // Démarrer les animations typées
  setTimeout(() => {
    typeWriter(typedTextElement, phrases, 80);
  }, 500);
  
  setTimeout(() => {
    typeWriter(typedProfileElement, profilePhrases, 100);
  }, 1000);
  
  // Créer les particules
  createParticles();
  
  // Initialiser les autres animations
  initScrollAnimations();
  animateSkillBars();
  initSmoothScroll();
  initParallax();
  initProjectCards();
  
  // Curseur personnalisé uniquement sur desktop
  if (!isMobile()) {
    initCustomCursor();
  }
}

// ===== OPTIMISATION PERFORMANCES =====
let ticking = false;
function requestTick(callback) {
  if (!ticking) {
    requestAnimationFrame(callback);
    ticking = true;
    setTimeout(() => { ticking = false; }, 100);
  }
}

// ===== LAZY LOADING IMAGES =====
function initLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}

// ===== RÉDUCTION DES ANIMATIONS SELON PRÉFÉRENCES UTILISATEUR =====
function respectMotionPreferences() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    document.documentElement.style.setProperty('--transition-speed', '0.01ms');
    
    // Désactiver les animations complexes
    const animatedElements = document.querySelectorAll('[style*="animation"]');
    animatedElements.forEach(el => {
      el.style.animation = 'none';
    });
  }
}

// ===== GESTION DU THÈME (OPTIONNEL) =====
function initThemeToggle() {
  const themeToggle = document.createElement('button');
  themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  themeToggle.className = 'theme-toggle';
  themeToggle.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: var(--gradient-primary);
    border: none;
    border-radius: 50%;
    color: white;
    cursor: pointer;
    z-index: 1000;
    transition: all 0.3s ease;
  `;
  
  document.body.appendChild(themeToggle);
  
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const icon = themeToggle.querySelector('i');
    icon.className = document.body.classList.contains('light-theme') ? 'fas fa-sun' : 'fas fa-moon';
  });
}

// ===== INITIALISATION AU DOM CHARGÉ =====
document.addEventListener('DOMContentLoaded', () => {
  respectMotionPreferences();
  initLazyLoading();
  
  // Optionnel: Activer le toggle de thème
  // initThemeToggle();
});

// ===== NETTOYAGE =====
window.addEventListener('beforeunload', () => {
  // Nettoyer les écouteurs d'événements si nécessaire
});

// ===== EXPORT POUR UTILISATION EXTERNE =====
window.PortfolioAnimations = {
  initAnimations,
  createParticles,
  typeWriter,
  animateSkillBars
};
