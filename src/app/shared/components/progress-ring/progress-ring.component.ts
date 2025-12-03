import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress-ring',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="progress-ring-container">
      <svg class="progress-ring" viewBox="0 0 100 100">
        <circle class="progress-ring-circle-bg" cx="50" cy="50" r="45"></circle>
        <circle
          class="progress-ring-circle"
          cx="50"
          cy="50"
          r="45"
          [style.stroke-dasharray]="circumference"
          [style.stroke-dashoffset]="strokeDashoffset"
        ></circle>
      </svg>
      <div class="progress-ring-text">
        <span class="percentage">{{ Math.round(percentage) }}%</span>
      </div>
    </div>
  `,
  styles: [`
    .progress-ring-container {
      position: relative;
      width: 120px;
      height: 120px;
    }

    svg.progress-ring {
      transform: rotate(-90deg);
      width: 100%;
      height: 100%;
    }

    .progress-ring-circle-bg {
      stroke: #E0E0E0;
      fill: transparent;
      stroke-width: 4;
    }

    .progress-ring-circle {
      stroke: #56BF7C;
      fill: transparent;
      stroke-width: 4;
      stroke-linecap: round;
      transition: stroke-dashoffset 0.35s;
    }

    .progress-ring-text {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      text-align: center;
    }

    .percentage {
      font-size: 1.5rem;
      font-weight: bold;
      color: #A50606;
    }
  `]
})
export class ProgressRingComponent {
  percentage = 75;
  circumference = 2 * Math.PI * 45;
  Math = Math;

  get strokeDashoffset(): number {
    return this.circumference * (1 - this.percentage / 100);
  }

  updateProgress(value: number): void {
    this.percentage = Math.min(100, Math.max(0, value));
  }
}
