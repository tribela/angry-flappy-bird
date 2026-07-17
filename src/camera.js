class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.offsetX = 0;
  }

  setOffset(offsetX) {
    this.offsetX = offsetX;
  }

  follow(target) {
    this.x = target.x - this.offsetX;
    this.y = 0;
  }

  worldToScreen(worldX, worldY) {
    return {
      x: worldX - this.x,
      y: worldY - this.y
    };
  }

  screenToWorld(screenX, screenY) {
    return {
      x: screenX + this.x,
      y: screenY + this.y
    };
  }

  getX() {
    return this.x;
  }

  getY() {
    return this.y;
  }
}

export { Camera };
