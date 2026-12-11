// Cozy procedural Web Audio synthesizer (music-box loop + tactile SFX)

class CozySoundEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private musicVol = 0.35;
  private sfxVol = 0.65;
  private step = 0;

  // Warm C major pentatonic lullaby notes
  private readonly melody = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 440.0];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlockAndSync(musicVolume: number, sfxVolume: number): void {
    this.musicVol = musicVolume;
    this.sfxVol = sfxVolume;
    this.ensureContext();
    this.syncMusicLoop();
  }

  public setVolumes(musicVolume: number, sfxVolume: number): void {
    this.musicVol = musicVolume;
    this.sfxVol = sfxVolume;
    this.syncMusicLoop();
  }

  private syncMusicLoop(): void {
    if (this.musicVol <= 0.02) {
      if (this.musicTimer !== null) {
        window.clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
      return;
    }
    if (this.musicTimer === null && this.ctx) {
      this.musicTimer = window.setInterval(() => {
        if (!this.ctx || this.ctx.state !== 'running' || this.musicVol <= 0.02) return;
        const freq = this.melody[this.step % this.melody.length];
        this.step += 1;
        this.playTone(freq, 0.55, 'sine', this.musicVol * 0.09);
      }, 920);
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    gainPeak: number,
    endFreq?: number,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || gainPeak <= 0.001) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  public playClick(): void {
    if (this.sfxVol <= 0.02) return;
    this.playTone(540, 0.08, 'triangle', this.sfxVol * 0.12, 680);
  }

  public playPurr(): void {
    if (this.sfxVol <= 0.02) return;
    this.playTone(440, 0.14, 'sine', this.sfxVol * 0.14, 587);
    window.setTimeout(() => {
      this.playTone(587, 0.16, 'sine', this.sfxVol * 0.12, 740);
    }, 90);
  }

  public playThreat(): void {
    if (this.sfxVol <= 0.02) return;
    this.playTone(360, 0.12, 'triangle', this.sfxVol * 0.18, 760);
  }

  public playEat(): void {
    if (this.sfxVol <= 0.02) return;
    this.playTone(320, 0.07, 'triangle', this.sfxVol * 0.14, 240);
    window.setTimeout(() => {
      this.playTone(390, 0.08, 'triangle', this.sfxVol * 0.12, 480);
    }, 95);
  }

  public playCoin(): void {
    if (this.sfxVol <= 0.02) return;
    this.playTone(784, 0.1, 'sine', this.sfxVol * 0.14);
    window.setTimeout(() => {
      this.playTone(1046.5, 0.22, 'sine', this.sfxVol * 0.14);
    }, 75);
  }

  public playVictory(): void {
    if (this.sfxVol <= 0.02) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      window.setTimeout(() => {
        this.playTone(freq, 0.24, 'triangle', this.sfxVol * 0.15);
      }, i * 85);
    });
  }

  public playLetterOpen(): void {
    if (this.sfxVol <= 0.02) return;
    [440, 554.37, 659.25].forEach((freq, i) => {
      window.setTimeout(() => {
        this.playTone(freq, 0.28, 'sine', this.sfxVol * 0.13);
      }, i * 100);
    });
  }
}

export const soundEngine = new CozySoundEngine();
