class UI {
  static renderScore(ctx, score, bestScore) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 48px Arial';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(score.toString(), ctx.canvas.width / 2, 60);
    ctx.restore();
  }

  static renderGameOver(ctx, score, bestScore) {
    ctx.save();

    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.font = 'bold 64px Arial';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('Game Over', centerX, centerY - 60);

    ctx.font = '32px Arial';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`Score: ${score}`, centerX, centerY + 10);

    ctx.font = '24px Arial';
    ctx.fillStyle = '#888888';
    ctx.fillText(`Best: ${bestScore}`, centerX, centerY + 60);

    ctx.restore();
  }

  static renderReady(ctx) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '24px Arial';
    ctx.fillStyle = '#888888';
    ctx.fillText('Drag to Launch', ctx.canvas.width / 2, ctx.canvas.height / 2);
    ctx.restore();
  }

  static renderRestart(ctx, progress) {
    ctx.save();
    const cx = ctx.canvas.width / 2;
    const cy = ctx.canvas.height / 2 + 120;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '24px Arial';
    ctx.fillStyle = '#888888';
    ctx.fillText('Hold to Restart', cx, cy);

    const gaugeY = cy + 30;
    const gaugeRadius = 18;
    const gaugeWidth = 4;

    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = gaugeWidth;
    ctx.beginPath();
    ctx.arc(cx, gaugeY, gaugeRadius, 0, Math.PI * 2);
    ctx.stroke();

    if (progress > 0) {
      ctx.strokeStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx, gaugeY, gaugeRadius, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
      ctx.stroke();
    }

    ctx.restore();
  }
}

export { UI };
