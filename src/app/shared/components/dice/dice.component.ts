import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-dice',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dice-container">
      <div class="dice" [@diceRoll]="isRolling">
        <div class="dice-face dice-1">1</div>
        <div class="dice-face dice-2">2</div>
        <div class="dice-face dice-3">3</div>
        <div class="dice-face dice-4">4</div>
        <div class="dice-face dice-5">5</div>
        <div class="dice-face dice-6">6</div>
      </div>
      <button class="roll-btn" (click)="rollDice()" [disabled]="isRolling">
        {{ isRolling ? 'Rolling...' : 'Roll Dice' }}
      </button>
      <div class="result" *ngIf="!isRolling && result > 0">
        Result: <strong>{{ result }}</strong>
      </div>
    </div>
  `,
  styles: [`
    .dice-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
      padding: 20px;
    }

    .dice {
      width: 80px;
      height: 80px;
      position: relative;
      transform-style: preserve-3d;
      transform: rotateX(-20deg) rotateY(-30deg);
    }

    .dice-face {
      position: absolute;
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #FFDC24 0%, #FFE455 100%);
      border: 2px solid #A50606;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      font-weight: bold;
      color: #A50606;

      &.dice-1 { transform: translateZ(40px); }
      &.dice-2 { transform: rotateY(180deg) translateZ(40px); }
      &.dice-3 { transform: rotateY(90deg) translateZ(40px); }
      &.dice-4 { transform: rotateY(-90deg) translateZ(40px); }
      &.dice-5 { transform: rotateX(90deg) translateZ(40px); }
      &.dice-6 { transform: rotateX(-90deg) translateZ(40px); }
    }

    .roll-btn {
      padding: 12px 24px;
      background: #A50606;
      color: white;
      border: 2px solid #A50606;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover:not(:disabled) {
        background: darken(#A50606, 10%);
        transform: translateY(-2px);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .result {
      font-size: 1.2rem;
      font-weight: 600;
      color: #A50606;
    }
  `],
  animations: [
    trigger('diceRoll', [
      state('rolling', style({
        transform: 'rotateX(720deg) rotateY(720deg) rotateZ(720deg)'
      })),
      state('stopped', style({
        transform: 'rotateX(0) rotateY(0) rotateZ(0)'
      })),
      transition('* => rolling', [
        animate('0.6s ease-out')
      ])
    ])
  ]
})
export class DiceComponent {
  @Output() rolled = new EventEmitter<number>();

  isRolling = false;
  result = 0;

  rollDice(): void {
    this.isRolling = true;
    this.result = 0;

    setTimeout(() => {
      this.result = Math.floor(Math.random() * 6) + 1;
      this.isRolling = false;
      this.rolled.emit(this.result);
    }, 600);
  }
}
