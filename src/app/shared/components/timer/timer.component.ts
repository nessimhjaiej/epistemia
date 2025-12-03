import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-timer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="timer-container">
      <div class="timer-display" [ngClass]="{ 'warning': timeLeft <= 10 }">
        <span class="time">{{ formatTime(timeLeft) }}</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" [style.width.%]="(timeLeft / totalTime) * 100"></div>
      </div>
    </div>
  `,
  styles: [`
    .timer-container {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 15px;
      background: rgba(255, 255, 255, 0.9);
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .timer-display {
      text-align: center;
      font-size: 2rem;
      font-weight: bold;
      color: #56BF7C;
      transition: all 0.3s ease;

      &.warning {
        color: #A50606;
        animation: pulse 0.5s infinite;
      }
    }

    .time {
      font-family: monospace;
    }

    .progress-bar {
      width: 100%;
      height: 8px;
      background: #E0E0E0;
      border-radius: 4px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #56BF7C 0%, #FFDC24 50%, #A50606 100%);
      transition: width 0.1s linear;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.7; }
    }
  `]
})
export class TimerComponent implements OnInit {
  @Input() totalTime: number = 30;
  
  timeLeft: number = 0;

  ngOnInit(): void {
    this.timeLeft = this.totalTime;
    this.startTimer();
  }

  private startTimer(): void {
    const interval = setInterval(() => {
      this.timeLeft--;
      if (this.timeLeft <= 0) {
        clearInterval(interval);
      }
    }, 1000);
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  }
}
