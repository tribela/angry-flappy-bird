class ScoreManager {
  constructor() {
    this.score = 0;
    this.bestScore = 0;
  }

  update(bird, pipes) {
    for (const pipe of pipes) {
      if (!pipe.scored && bird.x > pipe.x + pipe.width) {
        pipe.scored = true;
        this.score++;
        this.bestScore = Math.max(this.bestScore, this.score);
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
