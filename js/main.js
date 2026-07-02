// Loading Screen
function initLoadingScreen() {
  window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    loadingScreen.classList.add('hidden');

    // Remove loading screen from DOM after animation completes
    setTimeout(() => {
      loadingScreen.style.display = 'none';
    }, 500);
  });
}

// Dark/Light Mode Toggle
function applyStoredTheme(bodyEl, iconEl) {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    bodyEl.classList.add('light-mode');
    iconEl.classList.remove('fa-moon');
    iconEl.classList.add('fa-sun');
  }
}

function toggleTheme(bodyEl, iconEl) {
  bodyEl.classList.toggle('light-mode');

  if (bodyEl.classList.contains('light-mode')) {
    iconEl.classList.remove('fa-moon');
    iconEl.classList.add('fa-sun');
    localStorage.setItem('theme', 'light');
  } else {
    iconEl.classList.remove('fa-sun');
    iconEl.classList.add('fa-moon');
    localStorage.setItem('theme', 'dark');
  }
}

function initThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const body = document.body;

  applyStoredTheme(body, themeIcon);

  themeToggle.addEventListener('click', () => {
    toggleTheme(body, themeIcon);
  });
}

// Scroll Section Active Link ⬆⬇
function updateActiveLink(sections, navLinks) {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document.querySelector(`header nav a[href*='${id}']`).classList.add("active");
      });
    }
  });
}

function initScrollSpy() {
  let sections = document.querySelectorAll("section");
  let navLinks = document.querySelectorAll("header nav a");

  window.onscroll = () => {
    updateActiveLink(sections, navLinks);
    reveal();
  };
}

// Typing Animation
const words = ['Frontend Developer', 'Web Designer', 'UI/UX Designer', 'Creative Coder'];

function typeStep(state, element) {
  const currentWord = words[state.wordIndex];

  if (state.isDeleting) {
    element.textContent = currentWord.substring(0, state.charIndex - 1);
    state.charIndex--;
  } else {
    element.textContent = currentWord.substring(0, state.charIndex + 1);
    state.charIndex++;
  }

  if (!state.isDeleting && state.charIndex === currentWord.length) {
    setTimeout(() => { state.isDeleting = true; }, 2000);
  } else if (state.isDeleting && state.charIndex === 0) {
    state.isDeleting = false;
    state.wordIndex = (state.wordIndex + 1) % words.length;
  }

  const typingSpeed = state.isDeleting ? 100 : 200;
  setTimeout(() => typeStep(state, element), typingSpeed);
}

function initTypingAnimation() {
  const typingText = document.querySelector('.typing-text');
  const state = { wordIndex: 0, charIndex: 0, isDeleting: false };
  document.addEventListener('DOMContentLoaded', () => typeStep(state, typingText));
}

// Scroll Reveal Animation
function reveal() {
  const reveals = document.querySelectorAll('.reveal');

  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

// Initialize reveal on page load
document.addEventListener('DOMContentLoaded', reveal);

// Progress Bars Animation
function animateProgressBars() {
  const progressBars = document.querySelectorAll('.progress');

  progressBars.forEach((bar) => {
    const windowHeight = window.innerHeight;
    const barTop = bar.getBoundingClientRect().top;
    const barVisible = 150;

    if (barTop < windowHeight - barVisible) {
      const progress = bar.getAttribute('data-progress');
      bar.style.width = progress;
    }
  });
}

// Initialize progress bars animation
window.addEventListener('scroll', animateProgressBars);
document.addEventListener('DOMContentLoaded', animateProgressBars);

// Stats Counter Animation
function animateStats() {
  const statNumbers = document.querySelectorAll('.stat-number');
  const statsSection = document.querySelector('.stats-container');

  if (!statsSection) return;

  const sectionTop = statsSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight - 100) {
    statNumbers.forEach((stat) => {
      const target = parseInt(stat.getAttribute('data-target'));
      const duration = 2000; // 2 seconds
      const increment = target / (duration / 16); // 60fps
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          stat.textContent = Math.ceil(current);
          requestAnimationFrame(updateCounter);
        } else {
          stat.textContent = target;
        }
      };

      updateCounter();
    });

    // Remove event listener after animation starts
    window.removeEventListener('scroll', animateStats);
  }
}

// Initialize stats animation
window.addEventListener('scroll', animateStats);
document.addEventListener('DOMContentLoaded', animateStats);

// On Click Menu Icon
function initMenu() {
  let menuIcon = document.getElementById("icon-bar");
  let navbar = document.querySelector(".navbar");
  let navLinks = document.querySelectorAll("header nav a");
  menuIcon.onclick = () => {
    menuIcon.classList.toggle("fa-xmark");
    navbar.classList.toggle("show");
  };
  navLinks.forEach((sec) => {
    sec.onclick = () => {
      navbar.classList.remove("show");
      menuIcon.classList.remove("fa-xmark");
    };
  });
}

// Initialize all features (skip when loaded via require in Node/Jest)
if (typeof module === 'undefined' || !module.exports) {
  initLoadingScreen();
  initThemeToggle();
  initScrollSpy();
  initTypingAnimation();
  initMenu();
}

// Export for testing (Node.js/Jest)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    applyStoredTheme,
    toggleTheme,
    updateActiveLink,
    words,
    typeStep,
    reveal,
    animateProgressBars,
    animateStats,
  };
}
