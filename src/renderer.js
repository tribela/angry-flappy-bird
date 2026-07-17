function clearCanvas(ctx, canvas) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function applyCamera(ctx, camera) {
  ctx.save();
  ctx.translate(-camera.getX(), -camera.getY());
}

function restoreCamera(ctx) {
  ctx.restore();
}

function drawRect(ctx, x, y, width, height, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

function drawCircle(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export { clearCanvas, applyCamera, restoreCamera, drawRect, drawCircle };
