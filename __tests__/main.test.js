/**
 * @jest-environment jsdom
 */

beforeEach(() => {
  // Set up a minimal DOM that main.js expects
  document.body.innerHTML = `
    <div class="loading-screen"><div class="loader"></div><h2>Loading...</h2></div>
    <header class="header">
      <nav class="navbar">
        <a href="#home" class="active">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
      </nav>
      <div class="header-controls">
        <div class="theme-toggle"><i class="fa-solid fa-moon" id="theme-icon"></i></div>
        <i id="icon-bar" class="fa-solid fa-bars"></i>
      </div>
    </header>
    <section id="home">Home</section>
    <section id="about" class="reveal">About</section>
    <section id="skills" class="reveal">
      <div class="progress-bar"><div class="progress" data-progress="90%"></div></div>
      <div class="progress-bar"><div class="progress" data-progress="80%"></div></div>
    </section>
    <span class="typing-text"></span>
    <div class="stats-container">
      <div class="stat-number" data-target="50"></div>
      <div class="stat-number" data-target="100"></div>
    </div>
  `;
  document.body.classList.remove('light-mode');
  localStorage.clear();
  jest.useFakeTimers();
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
    cb();
    return 0;
  });
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

// Require after DOM setup
const {
  applyStoredTheme,
  toggleTheme,
  updateActiveLink,
  words,
  typeStep,
  reveal,
  animateProgressBars,
  animateStats,
} = require('../js/main');

describe('applyStoredTheme', () => {
  test('applies light mode when stored theme is light', () => {
    const bodyEl = document.body;
    const iconEl = document.getElementById('theme-icon');
    localStorage.setItem('theme', 'light');

    applyStoredTheme(bodyEl, iconEl);

    expect(bodyEl.classList.contains('light-mode')).toBe(true);
    expect(iconEl.classList.contains('fa-sun')).toBe(true);
    expect(iconEl.classList.contains('fa-moon')).toBe(false);
  });

  test('does not apply light mode when no theme is stored', () => {
    const bodyEl = document.body;
    const iconEl = document.getElementById('theme-icon');

    applyStoredTheme(bodyEl, iconEl);

    expect(bodyEl.classList.contains('light-mode')).toBe(false);
  });

  test('does not apply light mode when stored theme is dark', () => {
    const bodyEl = document.body;
    const iconEl = document.getElementById('theme-icon');
    localStorage.setItem('theme', 'dark');

    applyStoredTheme(bodyEl, iconEl);

    expect(bodyEl.classList.contains('light-mode')).toBe(false);
  });
});

describe('toggleTheme', () => {
  test('toggles to light mode and updates icon and localStorage', () => {
    const bodyEl = document.body;
    const iconEl = document.getElementById('theme-icon');

    toggleTheme(bodyEl, iconEl);

    expect(bodyEl.classList.contains('light-mode')).toBe(true);
    expect(iconEl.classList.contains('fa-sun')).toBe(true);
    expect(iconEl.classList.contains('fa-moon')).toBe(false);
    expect(localStorage.getItem('theme')).toBe('light');
  });

  test('toggles back to dark mode and updates icon and localStorage', () => {
    const bodyEl = document.body;
    const iconEl = document.getElementById('theme-icon');
    bodyEl.classList.add('light-mode');

    toggleTheme(bodyEl, iconEl);

    expect(bodyEl.classList.contains('light-mode')).toBe(false);
    expect(iconEl.classList.contains('fa-moon')).toBe(true);
    expect(iconEl.classList.contains('fa-sun')).toBe(false);
    expect(localStorage.getItem('theme')).toBe('dark');
  });
});

describe('updateActiveLink', () => {
  test('sets active class on matching nav link', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('header nav a');

    // Simulate section positions
    Object.defineProperty(sections[0], 'offsetTop', { value: 0, configurable: true });
    Object.defineProperty(sections[0], 'offsetHeight', { value: 500, configurable: true });
    Object.defineProperty(window, 'scrollY', { value: 100, writable: true, configurable: true });

    updateActiveLink(sections, navLinks);

    const homeLink = document.querySelector('header nav a[href*="home"]');
    expect(homeLink.classList.contains('active')).toBe(true);
  });

  test('removes active class from non-matching nav links', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('header nav a');

    Object.defineProperty(sections[0], 'offsetTop', { value: 0, configurable: true });
    Object.defineProperty(sections[0], 'offsetHeight', { value: 500, configurable: true });
    Object.defineProperty(window, 'scrollY', { value: 100, writable: true, configurable: true });

    // Pre-set about as active
    document.querySelector('header nav a[href*="about"]').classList.add('active');

    updateActiveLink(sections, navLinks);

    const aboutLink = document.querySelector('header nav a[href*="about"]');
    expect(aboutLink.classList.contains('active')).toBe(false);
  });
});

describe('words', () => {
  test('contains expected typing animation words', () => {
    expect(words).toEqual([
      'Frontend Developer',
      'Web Designer',
      'UI/UX Designer',
      'Creative Coder',
    ]);
  });
});

describe('typeStep', () => {
  test('types one character when not deleting', () => {
    const element = document.querySelector('.typing-text');
    const state = { wordIndex: 0, charIndex: 0, isDeleting: false };

    typeStep(state, element);

    expect(element.textContent).toBe('F');
    expect(state.charIndex).toBe(1);
  });

  test('types progressively through the word', () => {
    const element = document.querySelector('.typing-text');
    const state = { wordIndex: 0, charIndex: 4, isDeleting: false };

    typeStep(state, element);

    expect(element.textContent).toBe('Front');
    expect(state.charIndex).toBe(5);
  });

  test('deletes one character when isDeleting is true', () => {
    const element = document.querySelector('.typing-text');
    const state = { wordIndex: 0, charIndex: 5, isDeleting: true };

    typeStep(state, element);

    expect(element.textContent).toBe('Fron');
    expect(state.charIndex).toBe(4);
  });

  test('schedules isDeleting after reaching end of word', () => {
    const element = document.querySelector('.typing-text');
    const word = words[0];
    const state = { wordIndex: 0, charIndex: word.length - 1, isDeleting: false };

    typeStep(state, element);

    expect(state.charIndex).toBe(word.length);
    expect(state.isDeleting).toBe(false);

    // After 2000ms delay, isDeleting should become true
    jest.advanceTimersByTime(2000);
    expect(state.isDeleting).toBe(true);
  });

  test('advances to next word after deleting all characters', () => {
    const element = document.querySelector('.typing-text');
    const state = { wordIndex: 0, charIndex: 1, isDeleting: true };

    typeStep(state, element);

    expect(state.charIndex).toBe(0);
    expect(state.isDeleting).toBe(false);
    expect(state.wordIndex).toBe(1);
  });

  test('wraps around to first word after last word', () => {
    const element = document.querySelector('.typing-text');
    const state = { wordIndex: words.length - 1, charIndex: 1, isDeleting: true };

    typeStep(state, element);

    expect(state.wordIndex).toBe(0);
    expect(state.isDeleting).toBe(false);
  });

  test('uses slower speed when typing (200ms)', () => {
    const element = document.querySelector('.typing-text');
    const state = { wordIndex: 0, charIndex: 2, isDeleting: false };
    const setTimeoutSpy = jest.spyOn(global, 'setTimeout');

    typeStep(state, element);

    const calls = setTimeoutSpy.mock.calls;
    const lastCall = calls[calls.length - 1];
    expect(lastCall[1]).toBe(200);
  });

  test('uses faster speed when deleting (100ms)', () => {
    const element = document.querySelector('.typing-text');
    const state = { wordIndex: 0, charIndex: 5, isDeleting: true };
    const setTimeoutSpy = jest.spyOn(global, 'setTimeout');

    typeStep(state, element);

    const calls = setTimeoutSpy.mock.calls;
    const lastCall = calls[calls.length - 1];
    expect(lastCall[1]).toBe(100);
  });
});

describe('reveal', () => {
  test('adds active class to visible elements', () => {
    const revealEl = document.querySelector('.reveal');
    revealEl.getBoundingClientRect = jest.fn(() => ({ top: 100 }));
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true, configurable: true });

    reveal();

    expect(revealEl.classList.contains('active')).toBe(true);
  });

  test('does not add active class to elements below viewport threshold', () => {
    const revealEl = document.querySelector('.reveal');
    revealEl.getBoundingClientRect = jest.fn(() => ({ top: 700 }));
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true, configurable: true });

    reveal();

    expect(revealEl.classList.contains('active')).toBe(false);
  });

  test('adds active class when element is exactly at threshold', () => {
    const revealEl = document.querySelector('.reveal');
    // windowHeight - elementVisible = 800 - 150 = 650
    // elementTop < 650 means visible
    revealEl.getBoundingClientRect = jest.fn(() => ({ top: 649 }));
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true, configurable: true });

    reveal();

    expect(revealEl.classList.contains('active')).toBe(true);
  });
});

describe('animateProgressBars', () => {
  test('sets width on visible progress bars', () => {
    const bars = document.querySelectorAll('.progress');
    bars.forEach(bar => {
      bar.getBoundingClientRect = jest.fn(() => ({ top: 100 }));
    });
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true, configurable: true });

    animateProgressBars();

    expect(bars[0].style.width).toBe('90%');
    expect(bars[1].style.width).toBe('80%');
  });

  test('does not set width on progress bars below viewport', () => {
    const bars = document.querySelectorAll('.progress');
    bars.forEach(bar => {
      bar.getBoundingClientRect = jest.fn(() => ({ top: 700 }));
    });
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true, configurable: true });

    animateProgressBars();

    expect(bars[0].style.width).toBe('');
    expect(bars[1].style.width).toBe('');
  });
});

describe('animateStats', () => {
  test('animates stat counters when stats section is visible', () => {
    const statsContainer = document.querySelector('.stats-container');
    statsContainer.getBoundingClientRect = jest.fn(() => ({ top: 100 }));
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true, configurable: true });

    animateStats();

    const stats = document.querySelectorAll('.stat-number');
    expect(parseInt(stats[0].textContent)).toBe(50);
    expect(parseInt(stats[1].textContent)).toBe(100);
  });

  test('does not animate stats when section is below viewport', () => {
    const statsContainer = document.querySelector('.stats-container');
    statsContainer.getBoundingClientRect = jest.fn(() => ({ top: 800 }));
    Object.defineProperty(window, 'innerHeight', { value: 800, writable: true, configurable: true });

    animateStats();

    const stats = document.querySelectorAll('.stat-number');
    expect(stats[0].textContent).toBe('');
    expect(stats[1].textContent).toBe('');
  });

  test('returns early when no stats container exists', () => {
    document.querySelector('.stats-container').remove();

    // Should not throw
    expect(() => animateStats()).not.toThrow();
  });
});
