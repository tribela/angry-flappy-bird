import { Game, GameState } from './game.js';
import { Bird } from './bird.js';
import { PipeManager } from './pipes.js';
import { InputHandler } from './input.js';
import { checkBirdVsPipes, checkBirdVsFloor, checkBirdVsCeiling } from './collision.js';
import { ScoreManager } from './score.js';
import { UI } from './ui.js';
import { Camera } from './camera.js';
import { SoundManager } from './sound.js';
import { ShareModal } from './shareModal.js';
import { GameOverUI } from './gameOverUI.js';
import { buildShareText, buildMastodonUrl, buildTwitterUrl } from './share.js';
import { InstanceStorage } from './instanceStorage.js';
import { writeClipboard } from './clipboard.js';
import './share.css';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const camera = new Camera();
camera.setOffset(canvas.width / 3);

const bird = new Bird();
bird.reset(canvas.width / 3, canvas.height / 2);

const pipes = new PipeManager(canvas);
const scoreManager = new ScoreManager();
const soundManager = new SoundManager();
const shareModal = new ShareModal();
const gameOverUI = new GameOverUI(canvas);
const instanceStorage = new InstanceStorage();

gameOverUI.onRestart(() => {
  restartGame();
});

gameOverUI.onShare(() => {
  handleShare();
});

shareModal.onShareX(() => {
  const score = scoreManager.getScore();
  const lang = navigator.language || 'en';
  const url = window.location.href;
  const text = buildShareText(score, lang, url);
  window.open(buildTwitterUrl(text), '_blank');
});

shareModal.onShareMastodon(() => {
  const instance = shareModal.getInstanceInput();
  if (!instance) {
    shareModal.instanceInput.focus();
    return;
  }
  instanceStorage.set(instance);
  const score = scoreManager.getScore();
  const lang = navigator.language || 'en';
  const url = window.location.href;
  const text = buildShareText(score, lang, url);
  window.open(buildMastodonUrl(instance, text), '_blank');
});

shareModal.onCopy(() => {
  const score = scoreManager.getScore();
  const lang = navigator.language || 'en';
  const url = window.location.href;
  const text = buildShareText(score, lang, url);
  writeClipboard(text).then(() => {
    const originalText = shareModal.copyButton.textContent;
    shareModal.copyButton.textContent = '복사됨!';
    setTimeout(() => {
      shareModal.copyButton.textContent = originalText;
    }, 1500);
  }).catch(() => {
  });
});

shareModal.onClose(() => {
  shareModal.hide();
});

const game = new Game(canvas, ctx);
game.setBird(bird);

const input = new InputHandler(canvas, bird, camera);
input.setOnLaunch(() => {
  soundManager.play('launch');
});
input.setOnPointerDown(() => {
  soundManager.init();
});

let wasReady = true;
let crashSoundPlayed = false;
let prevState = game.state;

function handleShare() {
  input.setEnabled(false);
  const score = scoreManager.getScore();
  const lang = navigator.language || 'en';
  const url = window.location.href;
  const text = buildShareText(score, lang, url);

  if (navigator.share) {
    navigator.share({ title: 'Angry Flappy Bird', text })
      .catch(() => {
        shareModal.setInstanceInput(instanceStorage.get() || '');
        shareModal.show();
      });
  } else {
    shareModal.setInstanceInput(instanceStorage.get() || '');
    shareModal.show();
  }
}

function restartGame() {
  bird.reset(canvas.width / 3, canvas.height / 2);
  pipes.reset();
  scoreManager.reset();
  camera.x = 0;
  camera.y = 0;
  camera.setOffset(canvas.width / 3);
  input.setEnabled(true);
  wasReady = true;
  crashSoundPlayed = false;
  gameOverUI.hide();
  game.setState(GameState.READY);
}

const originalUpdate = game.update.bind(game);
game.update = function(dt) {
  pipes.update(dt, camera);

  if (this.state === GameState.READY) {
    if (wasReady && (bird.velocityX !== 0 || bird.velocityY !== 0)) {
      this.setState(GameState.PLAYING);
    }
    wasReady = (this.state === GameState.READY);
  }

  if (this.state === GameState.PLAYING) {
    bird.update(dt);
    camera.follow(bird);
    const prevScore = scoreManager.getScore();
    scoreManager.update(bird, pipes.pipes);
    if (scoreManager.getScore() > prevScore) {
      soundManager.play('score');
    }

    if (checkBirdVsPipes(bird, pipes.pipes, pipes) ||
        checkBirdVsFloor(bird, canvas.height)) {
      if (!crashSoundPlayed) {
        soundManager.play('crash');
        crashSoundPlayed = true;
      }
      this.setState(GameState.GAME_OVER);
      input.setEnabled(false);
    }
    checkBirdVsCeiling(bird);
  }

  if (this.state === GameState.GAME_OVER) {
    // Game over state handled by GameOverUI DOM buttons
  }

  if (this.state === GameState.GAME_OVER && prevState !== GameState.GAME_OVER) {
    if (!crashSoundPlayed) {
      soundManager.play('crash');
      crashSoundPlayed = true;
    }
    input.setEnabled(false);
    gameOverUI.show(
      scoreManager.getScore(),
      scoreManager.getBestScore(),
      scoreManager.getScore() > 0 && scoreManager.getScore() >= scoreManager.getBestScore()
    );
  }

  if (this.state !== GameState.GAME_OVER && prevState === GameState.GAME_OVER) {
    gameOverUI.hide();
  }

  prevState = this.state;
};

game.render = function() {
  ctx.fillStyle = '#70C5CE';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const DOT_SPACING = 100;
  const DOT_RADIUS = 2;
  const DOT_COLOR = 'rgba(255,255,255,0.3)';
  const startX = Math.floor(camera.getX() / DOT_SPACING) * DOT_SPACING;
  for (let x = startX; x < camera.getX() + canvas.width; x += DOT_SPACING) {
    for (let y = 0; y < canvas.height; y += DOT_SPACING) {
      const screen = camera.worldToScreen(x, y);
      ctx.fillStyle = DOT_COLOR;
      ctx.beginPath();
      ctx.arc(screen.x, screen.y, DOT_RADIUS, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  pipes.render(ctx, camera);
  bird.render(ctx, camera);

  if (this.state === GameState.READY) {
    UI.renderReady(ctx);
  }
  if (this.state === GameState.PLAYING) {
    UI.renderScore(ctx, scoreManager.getScore(), scoreManager.getBestScore());
  }

  input.renderDragVisual(ctx);
};

game.start();

window.game = game;
window.camera = camera;
window.bird = bird;
window.pipes = pipes;
window.GameState = GameState;

window.addEventListener('beforeunload', () => soundManager.destroy());
