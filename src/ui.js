class UI {
  static renderScore(ctx, score, bestScore) {
    ctx.save();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'alphabetic';
    ctx.font = 'bold 20px monospace';
    ctx.fillStyle = '#535353';
    const x = ctx.canvas.width - 20;
    const y = 40;
    const text = `HI ${UI._pad(bestScore)}     ${UI._pad(score)}`;
    ctx.fillText(text, x, y);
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

    ctx.font = 'bold 48px monospace';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('Game Over', centerX, centerY - 80);

    ctx.font = 'bold 32px monospace';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(UI._pad(score), centerX, centerY - 10);

    if (score > 0 && score >= bestScore) {
      ctx.font = 'bold 16px monospace';
      ctx.fillStyle = '#FFD700';
      ctx.fillText('NEW HI', centerX, centerY + 25);
    }

    ctx.font = '20px monospace';
    ctx.fillStyle = '#AAAAAA';
    ctx.fillText(`HI ${UI._pad(bestScore)}`, centerX, centerY + 60);

    ctx.restore();
  }

  static renderReady(ctx) {
    ctx.save();

    const best = UI._readBest();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'alphabetic';
    ctx.font = 'bold 20px monospace';
    ctx.fillStyle = '#535353';
    ctx.fillText(`HI ${UI._pad(best)}     ${UI._pad(0)}`, ctx.canvas.width - 20, 40);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '24px monospace';
    ctx.fillStyle = '#535353';
    ctx.fillText('Drag to Launch', ctx.canvas.width / 2, ctx.canvas.height / 2);

    ctx.restore();
  }

  static renderRestart(ctx, progress) {
    ctx.save();
    const cx = ctx.canvas.width / 2;
    const cy = ctx.canvas.height / 2 + 120;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '24px monospace';
    ctx.fillStyle = '#AAAAAA';
    ctx.fillText('Hold to Restart', cx, cy);

    const gaugeY = cy + 55;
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

  static _pad(value) {
    return String(value).padStart(5, '0');
  }

  static _readBest() {
    try {
      const stored = localStorage.getItem('flappyBestScore');
      return stored ? parseInt(stored, 10) || 0 : 0;
    } catch (e) {
      // localStorage unavailable (private mode, etc.)
      return 0;
    }
  }
}

export { UI };