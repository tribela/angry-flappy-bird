import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ScoreManager } from '../score.js';

describe('ScoreManager', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('Constructor with no localStorage → bestScore = 0', () => {
    const manager = new ScoreManager();
    expect(manager.getBestScore()).toBe(0);
  });

  it('Constructor with localStorage value "5" → bestScore = 5', () => {
    localStorage.setItem('flappyBestScore', '5');
    const manager = new ScoreManager();
    expect(manager.getBestScore()).toBe(5);
  });

  it('update() with pipe scored → score increases, bestScore updates, localStorage saved', () => {
    const manager = new ScoreManager();
    const bird = { x: 120, radius: 20 };
    const pipes = [{ x: 50, width: 40, scored: false }];

    manager.update(bird, pipes);

    expect(manager.getScore()).toBe(1);
    expect(manager.getBestScore()).toBe(1);
    expect(localStorage.getItem('flappyBestScore')).toBe('1');
  });

  it('reset() → score = 0, bestScore unchanged', () => {
    localStorage.setItem('flappyBestScore', '10');
    const manager = new ScoreManager();

    const bird = { x: 120, radius: 20 };
    const pipes = [{ x: 50, width: 40, scored: false }];
    manager.update(bird, pipes);
    manager.reset();

    expect(manager.getScore()).toBe(0);
    expect(manager.getBestScore()).toBe(10);
  });

  it('update() with score < bestScore → bestScore unchanged, no localStorage write', () => {
    localStorage.setItem('flappyBestScore', '5');
    const manager = new ScoreManager();

    const bird = { x: 120, radius: 20 };
    const pipes = [{ x: 50, width: 40, scored: false }];
    manager.update(bird, pipes);

    expect(manager.getScore()).toBe(1);
    expect(manager.getBestScore()).toBe(5);
    expect(localStorage.getItem('flappyBestScore')).toBe('5');
  });

  it('localStorage unavailable → no error thrown', () => {
    const getItemSpy = vi.spyOn(localStorage, 'getItem').mockImplementation(() => {
      throw new Error('localStorage not available');
    });
    const setItemSpy = vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
      throw new Error('localStorage not available');
    });

    expect(() => new ScoreManager()).not.toThrow();

    const manager = new ScoreManager();
    const bird = { x: 120, radius: 20 };
    const pipes = [{ x: 50, width: 40, scored: false }];
    expect(() => manager.update(bird, pipes)).not.toThrow();

    getItemSpy.mockRestore();
    setItemSpy.mockRestore();
  });
});
