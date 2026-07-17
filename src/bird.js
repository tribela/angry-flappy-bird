import { drawCircle, applyCamera, restoreCamera } from './renderer.js';

class Bird {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.velocityX = 0;
    this.velocityY = 0;
    this.radius = 20;
    this.gravity = 700;
  }

  update(dt) {
    this.velocityY += this.gravity * dt;
    this.x += this.velocityX * dt;
    this.y += this.velocityY * dt;
  }

  launch(vx, vy) {
    this.velocityX = this.velocityX * 0.3 + vx;
    this.velocityY = this.velocityY * 0.3 + vy;
  }

  reset(x, y) {
    this.x = x;
    this.y = y;
    this.velocityX = 0;
    this.velocityY = 0;
  }

  render(ctx, camera) {
    applyCamera(ctx, camera);
    drawCircle(ctx, this.x, this.y, this.radius, '#FFA500');
    restoreCamera(ctx);
  }
}

export { Bird };
