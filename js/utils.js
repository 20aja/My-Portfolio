/**
 * Shared utility functions for the portfolio site.
 */

/**
 * Check whether an element has scrolled into the viewport.
 * @param {Element} element - DOM element to check.
 * @param {number} [threshold=150] - Pixels from the bottom edge to trigger visibility.
 * @returns {boolean}
 */
function isInViewport(element, threshold = 150) {
  const elementTop = element.getBoundingClientRect().top;
  return elementTop < window.innerHeight - threshold;
}

/**
 * Run a callback on both 'scroll' and 'DOMContentLoaded' events.
 * Useful for animations that should trigger on load and while scrolling.
 * @param {Function} callback - The function to invoke.
 */
function onScrollAndLoad(callback) {
  window.addEventListener('scroll', callback);
  document.addEventListener('DOMContentLoaded', callback);
}

/**
 * Create a DOM element with a given class and append it to a parent.
 * @param {string} tag - The HTML tag name.
 * @param {string} className - CSS class to add.
 * @param {Element} [parent=document.body] - Parent element to append to.
 * @returns {Element} The created element.
 */
function createAndAppend(tag, className, parent = document.body) {
  const el = document.createElement(tag);
  el.classList.add(className);
  parent.appendChild(el);
  return el;
}

/**
 * Apply inline styles to an element from an object map.
 * @param {Element} element - Target DOM element.
 * @param {Object} styles - Key/value pairs of CSS properties.
 */
function applyStyles(element, styles) {
  Object.assign(element.style, styles);
}
