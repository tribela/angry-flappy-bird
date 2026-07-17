import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { SoundManager } from '../sound.js';

describe('SoundManager', () => {
  let mockAudioContext;
  let mockOscillator;
  let mockGainNode;
  let originalAudioContext;

  beforeEach(() => {
    mockOscillator = {
      type: '',
      frequency: {
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
    };

    mockGainNode = {
      gain: {
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
      },
      connect: vi.fn(),
    };

    mockAudioContext = {
      state: 'running',
      currentTime: 0,
      resume: vi.fn(),
      close: vi.fn(),
      createOscillator: vi.fn(() => mockOscillator),
      createGain: vi.fn(() => mockGainNode),
      destination: {},
    };

    originalAudioContext = window.AudioContext;
    window.AudioContext = vi.fn(function () {
      return mockAudioContext;
    });
  });

  afterEach(() => {
    window.AudioContext = originalAudioContext;
  });

  it('init() creates AudioContext', () => {
    const sm = new SoundManager();
    sm.init();
    expect(window.AudioContext).toHaveBeenCalled();
    expect(sm.isInitialized).toBe(true);
    expect(sm.audioContext).toBe(mockAudioContext);
  });

  it('init() with suspended state calls resume()', async () => {
    mockAudioContext.state = 'suspended';
    const sm = new SoundManager();
    await sm.init();
    expect(mockAudioContext.resume).toHaveBeenCalled();
    expect(sm.isInitialized).toBe(true);
  });

  it('play("score") creates square oscillator with correct frequency', () => {
    const sm = new SoundManager();
    sm.init();
    sm.play('score');

    expect(mockAudioContext.createOscillator).toHaveBeenCalled();
    expect(mockOscillator.type).toBe('square');
    expect(mockOscillator.frequency.setValueAtTime).toHaveBeenCalledWith(880, 0);
    expect(mockOscillator.frequency.linearRampToValueAtTime).toHaveBeenCalledWith(1320, 0.1);
    expect(mockOscillator.start).toHaveBeenCalledWith(0);
    expect(mockOscillator.stop).toHaveBeenCalledWith(0.1);
  });

  it('play("launch") creates square oscillator with descending frequency', () => {
    const sm = new SoundManager();
    sm.init();
    sm.play('launch');

    expect(mockAudioContext.createOscillator).toHaveBeenCalled();
    expect(mockOscillator.type).toBe('square');
    expect(mockOscillator.frequency.setValueAtTime).toHaveBeenCalledWith(440, 0);
    expect(mockOscillator.frequency.linearRampToValueAtTime).toHaveBeenCalledWith(220, 0.15);
    expect(mockOscillator.start).toHaveBeenCalledWith(0);
    expect(mockOscillator.stop).toHaveBeenCalledWith(0.15);
  });

  it('play("crash") creates sawtooth oscillator', () => {
    const sm = new SoundManager();
    sm.init();
    sm.play('crash');

    expect(mockAudioContext.createOscillator).toHaveBeenCalled();
    expect(mockOscillator.type).toBe('sawtooth');
    expect(mockOscillator.frequency.setValueAtTime).toHaveBeenCalledWith(200, 0);
    expect(mockOscillator.frequency.linearRampToValueAtTime).toHaveBeenCalledWith(50, 0.3);
    expect(mockOscillator.start).toHaveBeenCalledWith(0);
    expect(mockOscillator.stop).toHaveBeenCalledWith(0.3);
  });

  it('play() without init() does not throw', () => {
    const sm = new SoundManager();
    expect(() => sm.play('score')).not.toThrow();
    expect(mockAudioContext.createOscillator).not.toHaveBeenCalled();
  });

  it('destroy() closes AudioContext', () => {
    const sm = new SoundManager();
    sm.init();
    sm.destroy();
    expect(mockAudioContext.close).toHaveBeenCalled();
    expect(sm.audioContext).toBeNull();
    expect(sm.isInitialized).toBe(false);
  });

  it('AudioContext unavailable → no error', () => {
    window.AudioContext = undefined;
    window.webkitAudioContext = undefined;
    const sm = new SoundManager();
    expect(() => sm.init()).not.toThrow();
    expect(sm.isInitialized).toBe(false);
    expect(sm.audioContext).toBeNull();
  });
});
