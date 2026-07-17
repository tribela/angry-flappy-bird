import { applyCamera, restoreCamera, drawRect } from './renderer.js';

const PIPE_WIDTH = 60;
const GAP_HEIGHT = 180;
const PIPE_SPACING = 400;
const PIPE_COLOR = '#228B22';

class PipeManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.pipes = [];
    this.pipeWidth = PIPE_WIDTH;
    this.gapHeight = GAP_HEIGHT;
    this.pipeSpacing = PIPE_SPACING;
    this.nextSpawnX = canvas.width * 0.7;
    this.minGapY = canvas.height * 0.2;
    this.maxGapY = canvas.height * 0.8;
  }

  update(dt, camera) {
    if (!camera) return;
    this.pipes = this.pipes.filter(pipe => {
      if (pipe.scored) return false;
      if (pipe.x + this.pipeWidth < camera.getX() - 100) return false;
      return true;
    });
    while (this.nextSpawnX < camera.getX() + this.canvas.width + 100) {
      this.spawnPipe();
      this.nextSpawnX += this.pipeSpacing;
    }
  }

  spawnPipe() {
    const gapY = this.minGapY + Math.random() * (this.maxGapY - this.minGapY);
    this.pipes.push({
      x: this.nextSpawnX,
      gapY: gapY,
      width: this.pipeWidth,
      scored: false
    });
  }

  render(ctx, camera) {
    applyCamera(ctx, camera);

    for (const pipe of this.pipes) {
      const topHeight = pipe.gapY - this.gapHeight / 2;
      const bottomY = pipe.gapY + this.gapHeight / 2;
      const bottomHeight = this.canvas.height - bottomY;

      // Top pipe
      drawRect(ctx, pipe.x, 0, pipe.width, topHeight, PIPE_COLOR);

      // Bottom pipe
      drawRect(ctx, pipe.x, bottomY, pipe.width, bottomHeight, PIPE_COLOR);
    }

    restoreCamera(ctx);
  }

  reset() {
    this.pipes = [];
    this.nextSpawnX = this.canvas.width * 0.7;
  }
}

export { PipeManager };
