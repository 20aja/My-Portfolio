/**
 * @jest-environment jsdom
 */

const {
  createCursorElements,
  handleMouseMove,
  applyHoverEffect,
  removeHoverEffect,
} = require('../js/cursor');

describe('createCursorElements', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  test('creates cursor div with correct class', () => {
    const { cursor } = createCursorElements();

    expect(cursor.tagName).toBe('DIV');
    expect(cursor.classList.contains('cursor')).toBe(true);
  });

  test('creates cursor-dot div with correct class', () => {
    const { cursorDot } = createCursorElements();

    expect(cursorDot.tagName).toBe('DIV');
    expect(cursorDot.classList.contains('cursor-dot')).toBe(true);
  });

  test('appends both elements to document body', () => {
    createCursorElements();

    expect(document.body.querySelector('.cursor')).not.toBeNull();
    expect(document.body.querySelector('.cursor-dot')).not.toBeNull();
  });

  test('returns both cursor and cursorDot elements', () => {
    const result = createCursorElements();

    expect(result).toHaveProperty('cursor');
    expect(result).toHaveProperty('cursorDot');
  });
});

describe('handleMouseMove', () => {
  test('updates cursor position to match mouse coordinates', () => {
    const cursor = document.createElement('div');
    const cursorDot = document.createElement('div');
    const event = { clientX: 150, clientY: 250 };

    handleMouseMove(cursor, cursorDot, event);

    expect(cursor.style.left).toBe('150px');
    expect(cursor.style.top).toBe('250px');
  });

  test('updates cursorDot position to match mouse coordinates', () => {
    const cursor = document.createElement('div');
    const cursorDot = document.createElement('div');
    const event = { clientX: 300, clientY: 400 };

    handleMouseMove(cursor, cursorDot, event);

    expect(cursorDot.style.left).toBe('300px');
    expect(cursorDot.style.top).toBe('400px');
  });

  test('handles zero coordinates', () => {
    const cursor = document.createElement('div');
    const cursorDot = document.createElement('div');
    const event = { clientX: 0, clientY: 0 };

    handleMouseMove(cursor, cursorDot, event);

    expect(cursor.style.left).toBe('0px');
    expect(cursor.style.top).toBe('0px');
  });
});

describe('applyHoverEffect', () => {
  test('scales cursor up to 1.5x', () => {
    const cursor = document.createElement('div');
    const cursorDot = document.createElement('div');

    applyHoverEffect(cursor, cursorDot);

    expect(cursor.style.transform).toBe('translate(-50%, -50%) scale(1.5)');
  });

  test('scales cursorDot down to 0.5x', () => {
    const cursor = document.createElement('div');
    const cursorDot = document.createElement('div');

    applyHoverEffect(cursor, cursorDot);

    expect(cursorDot.style.transform).toBe('translate(-50%, -50%) scale(0.5)');
  });
});

describe('removeHoverEffect', () => {
  test('resets cursor scale to 1x', () => {
    const cursor = document.createElement('div');
    const cursorDot = document.createElement('div');

    // First apply hover effect
    applyHoverEffect(cursor, cursorDot);
    // Then remove it
    removeHoverEffect(cursor, cursorDot);

    expect(cursor.style.transform).toBe('translate(-50%, -50%) scale(1)');
  });

  test('resets cursorDot scale to 1x', () => {
    const cursor = document.createElement('div');
    const cursorDot = document.createElement('div');

    applyHoverEffect(cursor, cursorDot);
    removeHoverEffect(cursor, cursorDot);

    expect(cursorDot.style.transform).toBe('translate(-50%, -50%) scale(1)');
  });
});
