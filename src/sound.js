export class SoundManager {
  constructor() {
    this.audioContext = null;
    this.isInitialized = false;
  }

  async init() {
    if (this.isInitialized) return;

    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();

      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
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

  _vibrate(pattern) {
    try {
      if (navigator.vibrate) {
        navigator.vibrate(pattern);
      }
    } catch {}
  }

  play(type) {
    if (!this.audioContext) return;

    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }

    try {
      switch (type) {
        case 'score':
          this._playTone(880, 1320, 'square', 0.1, 0.3);
          this._vibrate(10);
          break;
        case 'launch':
          this._playTone(440, 220, 'square', 0.15, 0.3);
          this._vibrate(5);
          break;
        case 'crash':
          this._playTone(200, 50, 'sawtooth', 0.3, 0.4);
          this._vibrate(50);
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
