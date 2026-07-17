import { drawCircle } from './renderer.js';

class InputHandler {
  constructor(canvas, bird, camera) {
    this.canvas = canvas;
    this.bird = bird;
    this.camera = camera;

    this.isDragging = false;
    this._pointerPressed = false;
    this.startX = 0;
    this.startY = 0;
    this.currentX = 0;
    this.currentY = 0;
    this.enabled = true;
    this.onLaunch = null;
    this.onPointerDown = null;

    this.pointerDown = this.pointerDown.bind(this);
    this.pointerMove = this.pointerMove.bind(this);
    this.pointerUp = this.pointerUp.bind(this);

    this.canvas.addEventListener('pointerdown', this.pointerDown);
    this.canvas.addEventListener('pointermove', this.pointerMove);
    this.canvas.addEventListener('pointerup', this.pointerUp);
    this.canvas.addEventListener('pointercancel', this.pointerUp);
  }

  pointerDown(e) {
    this._pointerPressed = true;
    if (!this.enabled) return;
    e.preventDefault();

    if (this.onPointerDown) {
      this.onPointerDown();
    }

    const rect = this.canvas.getBoundingClientRect();
    this.startX = e.clientX - rect.left;
    this.startY = e.clientY - rect.top;
    this.currentX = this.startX;
    this.currentY = this.startY;
    this.isDragging = true;
    e.target.setPointerCapture(e.pointerId);
  }

  pointerMove(e) {
    if (!this.isDragging || !this.enabled) return;

    const rect = this.canvas.getBoundingClientRect();
    this.currentX = e.clientX - rect.left;
    this.currentY = e.clientY - rect.top;
  }

  pointerUp(e) {
    this._pointerPressed = false;
    if (!this.isDragging || !this.enabled) return;

    let dx = this.currentX - this.startX;
    let dy = this.currentY - this.startY;
    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance >= 10) {
      const MAX_RADIUS = 200;
      if (distance > MAX_RADIUS) {
        const scale = MAX_RADIUS / distance;
        dx *= scale;
        dy *= scale;
        distance = MAX_RADIUS;
      }
      const powerFactor = 3.5;
      this.bird.launch(-dx * powerFactor, -dy * powerFactor);
      if (this.onLaunch) {
        this.onLaunch();
      }
    }

    this.isDragging = false;
    e.target.releasePointerCapture(e.pointerId);
  }

  isPointerDown() {
    return this.isDragging;
  }

  isPointerPressed() {
    return this._pointerPressed;
  }

  setOnLaunch(callback) {
    this.onLaunch = callback;
  }

  setOnPointerDown(callback) {
    this.onPointerDown = callback;
  }

  renderDragVisual(ctx) {
    if (!this.isDragging) return;

    let dx = this.currentX - this.startX;
    let dy = this.currentY - this.startY;
    let distance = Math.sqrt(dx * dx + dy * dy);

    const MAX_RADIUS = 200;
    if (distance > MAX_RADIUS) {
      const scale = MAX_RADIUS / distance;
      dx *= scale;
      dy *= scale;
    }

    const pullX = this.startX + dx;
    const pullY = this.startY + dy;

    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(this.startX, this.startY, MAX_RADIUS, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(this.startX, this.startY);
    ctx.lineTo(pullX, pullY);
    ctx.stroke();

    drawCircle(ctx, pullX, pullY, 5, '#FFFFFF');
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled) {
      this.isDragging = false;
      this._pointerPressed = false;
    }
  }

  destroy() {
    this.canvas.removeEventListener('pointerdown', this.pointerDown);
    this.canvas.removeEventListener('pointermove', this.pointerMove);
    this.canvas.removeEventListener('pointerup', this.pointerUp);
    this.canvas.removeEventListener('pointercancel', this.pointerUp);
  }
}

export { InputHandler };
