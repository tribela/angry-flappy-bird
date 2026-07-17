export class SoundManager {
  constructor() {
    this.audioContext = null;
    this.isInitialized = false;
  }

  init() {
    if (this.isInitialized) {
      return;
    }

    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();

      if (this.audioContext.state === 'suspended') {
        this.audioContext.resume();
      }

      this.isInitialized = true;
    } catch {
      // Browser does not support Web Audio API
    }
  }

  _playTone(freqStart, freqEnd, type, duration, gainLevel) {
    const now = this.audioContext.currentTime;

    const oscillator = this.audioContext.createOscillator();
    oscillator.type = type;

    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(freqStart, now);
    oscillator.frequency.linearRampToValueAtTime(freqEnd, now + duration);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(gainLevel, now + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, now + duration);

    oscillator.start(now);
    oscillator.stop(now + duration);

    return { oscillator, gainNode };
  }

  play(type) {
    if (!this.isInitialized) {
      return;
    }

    try {
      switch (type) {
        case 'score':
          this._playTone(880, 1320, 'square', 0.1, 0.3);
          break;
        case 'launch':
          this._playTone(440, 220, 'square', 0.15, 0.3);
          break;
        case 'crash':
          this._playTone(200, 50, 'sawtooth', 0.3, 0.4);
          break;
      }
    } catch {
      // Ignore playback errors
    }
  }

  destroy() {
    if (this.audioContext) {
      this.audioContext.close();
    }
    this.audioContext = null;
    this.isInitialized = false;
  }
}
