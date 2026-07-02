// Custom Cursor
function createCursorElements() {
  const cursor = document.createElement('div');
  cursor.classList.add('cursor');
  document.body.appendChild(cursor);

  const cursorDot = document.createElement('div');
  cursorDot.classList.add('cursor-dot');
  document.body.appendChild(cursorDot);

  return { cursor, cursorDot };
}

function handleMouseMove(cursor, cursorDot, e) {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';

  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top = e.clientY + 'px';
}

function applyHoverEffect(cursor, cursorDot) {
  cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
  cursorDot.style.transform = 'translate(-50%, -50%) scale(0.5)';
}

function removeHoverEffect(cursor, cursorDot) {
  cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
}

function initCursor() {
  const { cursor, cursorDot } = createCursorElements();

  document.addEventListener('mousemove', (e) => {
    handleMouseMove(cursor, cursorDot, e);
  });

  // Cursor hover effect on links and buttons
  const interactiveElements = document.querySelectorAll('a, button, .btn, .services-box, .portfolio-box');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      applyHoverEffect(cursor, cursorDot);
    });

    el.addEventListener('mouseleave', () => {
      removeHoverEffect(cursor, cursorDot);
    });
  });
}

initCursor();

// Export for testing (Node.js/Jest)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createCursorElements,
    handleMouseMove,
    applyHoverEffect,
    removeHoverEffect,
  };
}
