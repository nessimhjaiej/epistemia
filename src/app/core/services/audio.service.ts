import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private isMutedSubject = new BehaviorSubject<boolean>(false);
  isMuted$: Observable<boolean> = this.isMutedSubject.asObservable();

  private audioContext: AudioContext | null = null;
  private audioElements: Map<string, HTMLAudioElement> = new Map();

  constructor() {
    this.initializeAudioContext();
  }

  private initializeAudioContext(): void {
    if (typeof window !== 'undefined' && window.AudioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  playSound(soundName: string): void {
    if (this.isMutedSubject.value) return;

    // Create synthetic sounds using Web Audio API
    switch (soundName) {
      case 'loading':
        this.playTone(440, 0.2, 'sine');
        break;
      case 'click':
        this.playTone(800, 0.1, 'sine');
        break;
      case 'dice':
        this.playTone(500, 0.15, 'sine');
        break;
      case 'cardFlip':
        this.playTone(600, 0.1, 'sine');
        break;
      case 'correct':
        this.playCorrectSound();
        break;
      case 'wrong':
        this.playWrongSound();
        break;
      case 'timerAlert':
        this.playTone(900, 0.2, 'sine');
        break;
      case 'gameOver':
        this.playGameOverSound();
        break;
      default:
        break;
    }
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine'): void {
    if (!this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  private playCorrectSound(): void {
    if (!this.audioContext) return;

    const notes = [523.25, 659.25, 783.99]; // C, E, G
    notes.forEach((freq, index) => {
      setTimeout(() => this.playTone(freq, 0.2), index * 100);
    });
  }

  private playWrongSound(): void {
    if (!this.audioContext) return;

    const notes = [392, 329.63]; // G, E
    notes.forEach((freq, index) => {
      setTimeout(() => this.playTone(freq, 0.2), index * 100);
    });
  }

  private playGameOverSound(): void {
    if (!this.audioContext) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C, E, G, C
    notes.forEach((freq, index) => {
      setTimeout(() => this.playTone(freq, 0.3), index * 150);
    });
  }

  toggleMute(): void {
    this.isMutedSubject.next(!this.isMutedSubject.value);
  }

  setMuted(isMuted: boolean): void {
    this.isMutedSubject.next(isMuted);
  }
}
