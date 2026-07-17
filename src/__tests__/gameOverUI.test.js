import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { GameOverUI } from '../gameOverUI.js';

describe('GameOverUI', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('Constructor with canvas creates overlay div', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    document.body.appendChild(canvas);

    const gameOverUI = new GameOverUI(canvas);

    expect(gameOverUI.overlay).toBeDefined();
    expect(gameOverUI.overlay.tagName).toBe('DIV');
  });

  it('show(score, bestScore, isNewHi) displays score text, Game Over, and buttons', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    document.body.appendChild(canvas);

    const gameOverUI = new GameOverUI(canvas);
    gameOverUI.show(5, 10, false);

    const overlayText = gameOverUI.overlay.textContent;
    expect(overlayText).toContain('Game Over');
    expect(overlayText).toContain(String(5).padStart(5, '0'));
    expect(gameOverUI.overlay.querySelector('.restart-btn')).not.toBeNull();
    expect(gameOverUI.overlay.querySelector('.share-btn')).not.toBeNull();
  });

  it('show(score, bestScore, true) displays NEW HI badge', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    document.body.appendChild(canvas);

    const gameOverUI = new GameOverUI(canvas);
    gameOverUI.show(100, 50, true);

    const overlayText = gameOverUI.overlay.textContent;
    expect(overlayText).toMatch(/NEW\s*HI/i);
  });

  it('show(score, bestScore, false) does NOT display NEW HI badge', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    document.body.appendChild(canvas);

    const gameOverUI = new GameOverUI(canvas);
    gameOverUI.show(5, 10, false);

    const overlayText = gameOverUI.overlay.textContent;
    expect(overlayText).not.toMatch(/NEW\s*HI/i);
  });

  it('onRestart(callback) - click restart button calls callback', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    document.body.appendChild(canvas);

    const gameOverUI = new GameOverUI(canvas);
    gameOverUI.show(5, 10, false);

    let called = false;
    gameOverUI.onRestart(() => { called = true; });

    const restartBtn = gameOverUI.overlay.querySelector('.restart-btn');
    restartBtn.click();

    expect(called).toBe(true);
  });

  it('onShare(callback) - click share button calls callback', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    document.body.appendChild(canvas);

    const gameOverUI = new GameOverUI(canvas);
    gameOverUI.show(5, 10, false);

    let called = false;
    gameOverUI.onShare(() => { called = true; });

    const shareBtn = gameOverUI.overlay.querySelector('.share-btn');
    shareBtn.click();

    expect(called).toBe(true);
  });

  it('hide() removes active class from overlay', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    document.body.appendChild(canvas);

    const gameOverUI = new GameOverUI(canvas);
    gameOverUI.show(5, 10, false);

    expect(gameOverUI.overlay.classList.contains('active')).toBe(true);

    gameOverUI.hide();

    expect(gameOverUI.overlay.classList.contains('active')).toBe(false);
  });
});
