/**
 * @jest-environment jsdom
 */

const { Particle, initParticles } = require('../js/particles');

describe('Particle', () => {
  let canvas, ctx;

  beforeEach(() => {
    canvas = { width: 800, height: 600 };
    ctx = {
      fillStyle: '',
      beginPath: jest.fn(),
      arc: jest.fn(),
      fill: jest.fn(),
    };
  });

  test('constructor initializes position within canvas bounds', () => {
    const particle = new Particle(canvas, ctx);

    expect(particle.x).toBeGreaterThanOrEqual(0);
    expect(particle.x).toBeLessThanOrEqual(canvas.width);
    expect(particle.y).toBeGreaterThanOrEqual(0);
    expect(particle.y).toBeLessThanOrEqual(canvas.height);
  });

  test('constructor initializes size between 1 and 4', () => {
    const particle = new Particle(canvas, ctx);

    expect(particle.size).toBeGreaterThanOrEqual(1);
    expect(particle.size).toBeLessThanOrEqual(4);
  });

  test('constructor initializes speed between -1 and 1', () => {
    const particle = new Particle(canvas, ctx);

    expect(particle.speedX).toBeGreaterThanOrEqual(-1);
    expect(particle.speedX).toBeLessThanOrEqual(1);
    expect(particle.speedY).toBeGreaterThanOrEqual(-1);
    expect(particle.speedY).toBeLessThanOrEqual(1);
  });

  test('constructor sets color to cyan', () => {
    const particle = new Particle(canvas, ctx);
    expect(particle.color).toBe('#0ef');
  });

  test('constructor stores canvas and ctx references', () => {
    const particle = new Particle(canvas, ctx);
    expect(particle.canvas).toBe(canvas);
    expect(particle.ctx).toBe(ctx);
  });

  test('update moves particle by its speed', () => {
    const particle = new Particle(canvas, ctx);
    particle.x = 400;
    particle.y = 300;
    particle.speedX = 0.5;
    particle.speedY = -0.3;

    particle.update();

    expect(particle.x).toBe(400.5);
    expect(particle.y).toBeCloseTo(299.7);
  });

  test('update bounces off right edge', () => {
    const particle = new Particle(canvas, ctx);
    particle.x = 801;
    particle.speedX = 1;

    particle.update();

    expect(particle.speedX).toBe(-1);
  });

  test('update bounces off left edge', () => {
    const particle = new Particle(canvas, ctx);
    particle.x = -1;
    particle.speedX = -0.5;

    particle.update();

    expect(particle.speedX).toBe(0.5);
  });

  test('update bounces off bottom edge', () => {
    const particle = new Particle(canvas, ctx);
    particle.y = 601;
    particle.speedY = 0.7;

    particle.update();

    expect(particle.speedY).toBe(-0.7);
  });

  test('update bounces off top edge', () => {
    const particle = new Particle(canvas, ctx);
    particle.y = -1;
    particle.speedY = -0.4;

    particle.update();

    expect(particle.speedY).toBe(0.4);
  });

  test('draw calls canvas drawing methods', () => {
    const particle = new Particle(canvas, ctx);
    particle.x = 100;
    particle.y = 200;
    particle.size = 2;

    particle.draw();

    expect(ctx.fillStyle).toBe('#0ef');
    expect(ctx.beginPath).toHaveBeenCalled();
    expect(ctx.arc).toHaveBeenCalledWith(100, 200, 2, 0, Math.PI * 2);
    expect(ctx.fill).toHaveBeenCalled();
  });

  test('particle does not bounce when inside canvas bounds', () => {
    const particle = new Particle(canvas, ctx);
    particle.x = 400;
    particle.y = 300;
    particle.speedX = 0.5;
    particle.speedY = 0.5;

    particle.update();

    expect(particle.speedX).toBe(0.5);
    expect(particle.speedY).toBe(0.5);
  });
});

describe('initParticles', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    // Mock getContext
    HTMLCanvasElement.prototype.getContext = jest.fn(() => ({
      clearRect: jest.fn(),
      beginPath: jest.fn(),
      strokeStyle: '',
      lineWidth: 0,
      moveTo: jest.fn(),
      lineTo: jest.fn(),
      stroke: jest.fn(),
      fillStyle: '',
      arc: jest.fn(),
      fill: jest.fn(),
    }));
    // Mock requestAnimationFrame to prevent infinite loop
    jest.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 0);
    window.innerWidth = 1024;
    window.innerHeight = 768;
  });

  afterEach(() => {
    window.requestAnimationFrame.mockRestore();
  });

  test('creates and inserts a canvas element into the body', () => {
    initParticles();

    const canvas = document.getElementById('particles-canvas');
    expect(canvas).not.toBeNull();
    expect(canvas.tagName).toBe('CANVAS');
  });

  test('canvas has correct styles', () => {
    initParticles();

    const canvas = document.getElementById('particles-canvas');
    expect(canvas.style.position).toBe('fixed');
    expect(canvas.style.top).toBe('0px');
    expect(canvas.style.left).toBe('0px');
    expect(canvas.style.zIndex).toBe('-1');
    expect(canvas.style.pointerEvents).toBe('none');
  });

  test('canvas dimensions match window size', () => {
    initParticles();

    const canvas = document.getElementById('particles-canvas');
    expect(canvas.width).toBe(1024);
    expect(canvas.height).toBe(768);
  });

  test('calls requestAnimationFrame for animation loop', () => {
    initParticles();

    expect(window.requestAnimationFrame).toHaveBeenCalled();
  });
});
