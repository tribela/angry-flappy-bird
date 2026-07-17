class ScoreManager {
  constructor() {
    this.score = 0;
    this.bestScore = 0;
    this._loadBest();
  }

  _loadBest() {
    try {
      const stored = localStorage.getItem('flappyBestScore');
      if (stored !== null) {
        const parsed = parseInt(stored, 10);
        if (!isNaN(parsed)) {
          this.bestScore = parsed;
        }
      }
    } catch {
      // localStorage unavailable (private mode, unsupported browser)
    }
  }

  _saveBest() {
    try {
      localStorage.setItem('flappyBestScore', this.bestScore.toString());
    } catch {
      // localStorage unavailable (private mode, unsupported browser)
    }
  }

  update(bird, pipes) {
    for (const pipe of pipes) {
      if (!pipe.scored && bird.x - bird.radius > pipe.x + pipe.width) {
        pipe.scored = true;
        this.score++;
        const prevBest = this.bestScore;
        this.bestScore = Math.max(this.bestScore, this.score);
        if (this.bestScore > prevBest) {
          this._saveBest();
        }
      }
    }
  }

  reset() {
    this.score = 0;
  }

  getScore() {
    return this.score;
  }

  getBestScore() {
    return this.bestScore;
  }
}

export { ScoreManager };
