const GameState = {
  READY: 'READY',
  PLAYING: 'PLAYING',
  GAME_OVER: 'GAME_OVER'
};

class Game {
  constructor(canvas, ctx) {
    this.canvas = canvas;
    this.ctx = ctx;
    this.state = GameState.READY;
    this.lastTime = 0;
    this.running = false;

    this.bird = null;
    this.pipes = [];
    this.ground = { y: 0, height: 100 };
  }

  setBird(bird) {
    this.bird = bird;
  }

  setPipes(pipes) {
    this.pipes = pipes;
  }

  setGround(y, height) {
    this.ground.y = y;
    this.ground.height = height;
  }

  start() {
    this.running = true;
    this.lastTime = performance.now();
    this.loop();
  }

  stop() {
    this.running = false;
  }

  loop() {
    if (!this.running) return;

    const now = performance.now();
    let dt = (now - this.lastTime) / 1000;
    dt = Math.min(dt, 0.1);
    this.lastTime = now;

    this.update(dt);
    this.render();

    requestAnimationFrame(() => this.loop());
  }

  update(dt) {
    if (this.state === GameState.PLAYING && this.bird) {
      this.bird.update(dt);
    }
  }

  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  setState(newState) {
    this.state = newState;
  }

  getState() {
    return this.state;
  }
}

export { Game, GameState };
