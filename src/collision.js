function circleRectCollision(bird, rectX, rectY, rectWidth, rectHeight) {
  const closestX = Math.max(rectX, Math.min(bird.x, rectX + rectWidth));
  const closestY = Math.max(rectY, Math.min(bird.y, rectY + rectHeight));

  const distanceX = bird.x - closestX;
  const distanceY = bird.y - closestY;
  const distanceSquared = distanceX * distanceX + distanceY * distanceY;

  return distanceSquared < bird.radius * bird.radius;
}

function checkBirdVsPipes(bird, pipes, pipeManager) {
  for (const pipe of pipes) {
    const gapHalf = pipeManager.gapHeight / 2;
    const topRectHeight = pipe.gapY - gapHalf;
    const bottomY = pipe.gapY + gapHalf;

    if (circleRectCollision(bird, pipe.x, 0, pipe.width, topRectHeight)) {
      return true;
    }

    if (circleRectCollision(bird, pipe.x, bottomY, pipe.width, pipeManager.canvas.height - bottomY)) {
      return true;
    }
  }
  return false;
}

function checkBirdVsFloor(bird, canvasHeight) {
  return bird.y - bird.radius > canvasHeight;
}

function checkBirdVsCeiling(bird) {
  if (bird.y - bird.radius < 0) {
    bird.velocityY = Math.abs(bird.velocityY) * 0.7;
    return true;
  }
  return false;
}

export { checkBirdVsPipes, checkBirdVsFloor, checkBirdVsCeiling };
