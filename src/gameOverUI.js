export class GameOverUI {
  constructor(canvas) {
    this._restartCallback = null;
    this._shareCallback = null;

    this.overlay = document.createElement('div');
    this.overlay.className = 'game-over-overlay';

    this.content = document.createElement('div');
    this.content.className = 'game-over-content';
    this.overlay.appendChild(this.content);

    this.overlay.addEventListener('click', (e) => {
      if (e.target.closest('.restart-btn') && this._restartCallback) {
        this._restartCallback();
      }
      if (e.target.closest('.share-btn') && this._shareCallback) {
        this._shareCallback();
      }
    });

    document.body.appendChild(this.overlay);
  }

  show(score, bestScore, isNewHi) {
    const paddedScore = String(score).padStart(5, '0');
    const paddedBest = String(bestScore).padStart(5, '0');

    let html = `<h1 class="game-over-title">Game Over</h1>`;
    html += `<div class="game-over-score">${paddedScore}</div>`;

    if (isNewHi) {
      html += `<div class="game-over-new-hi">NEW HI</div>`;
    }

    html += `<div class="game-over-best">HI ${paddedBest}</div>`;
    html += `<div class="game-over-buttons">`;
    html += `<button class="game-over-button restart-btn">다시 시작</button>`;
    html += `<button class="game-over-button share-btn share">공유</button>`;
    html += `</div>`;

    this.content.innerHTML = html;
    this.overlay.classList.add('active');
  }

  hide() {
    this.overlay.classList.remove('active');
  }

  onRestart(callback) {
    this._restartCallback = callback;
  }

  onShare(callback) {
    this._shareCallback = callback;
  }
}
