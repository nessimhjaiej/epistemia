import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-card-flip',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flip-container" [@flipAnimation]="flipState" (click)="onCardClick()">
      <div class="flip-card">
        <div class="flip-front">
          <div class="card-back">
            <span class="question-mark">?</span>
          </div>
        </div>
        <div class="flip-back">
          <div class="card-front" [ngSwitch]="displayMode">
            <div *ngSwitchCase="'question'" class="question-content">
              <h3>{{ question?.text }}</h3>
              <div class="choices">
                <button 
                  *ngFor="let choice of question?.choices; let i = index"
                  class="choice-btn"
                  (click)="selectChoice($event, i)"
                  [disabled]="selectedChoice !== null">
                  {{ choice }}
                </button>
              </div>
            </div>

            <div *ngSwitchCase="'feedback'" class="feedback-content" [ngClass]="{ 'correct': isCorrect, 'incorrect': !isCorrect }">
              <div class="feedback-icon">
                {{ isCorrect ? '✓' : '✗' }}
              </div>
              <h3>{{ isCorrect ? 'Correct!' : 'Incorrect!' }}</h3>
              <p>{{ isCorrect ? '+' + points + ' points' : 'Correct answer: ' + correctAnswerText }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .flip-container {
      width: 100%;
      max-width: 400px;
      height: 300px;
      perspective: 1000px;
      cursor: pointer;
    }

    .flip-card {
      position: relative;
      width: 100%;
      height: 100%;
      transition: transform 0.6s;
      transform-style: preserve-3d;
    }

    .flip-front,
    .flip-back {
      position: absolute;
      width: 100%;
      height: 100%;
      backface-visibility: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
    }

    .flip-front {
      background: linear-gradient(135deg, #A50606 0%, #B4304A 100%);
      color: white;
      border: 3px solid white;
    }

    .flip-back {
      background: #EEE7C3;
      color: #272727;
      transform: rotateY(180deg);
      border: 3px solid #A50606;
      padding: 20px;
    }

    .card-back {
      text-align: center;
    }

    .question-mark {
      font-size: 4rem;
      font-weight: bold;
      animation: pulse 2s infinite;
    }

    .question-content {
      width: 100%;
    }

    .question-content h3 {
      margin-bottom: 20px;
      font-size: 1.2rem;
    }

    .choices {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .choice-btn {
      padding: 12px 16px;
      background: #56BF7C;
      color: white;
      border: 2px solid #00625D;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;

      &:hover:not(:disabled) {
        background: #00625D;
        transform: translateX(4px);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .feedback-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 15px;
      padding: 20px;

      &.correct {
        color: #00625D;
      }

      &.incorrect {
        color: #A50606;
      }
    }

    .feedback-icon {
      font-size: 3rem;
      font-weight: bold;
    }

    .feedback-content h3 {
      margin: 0;
    }

    .feedback-content p {
      margin: 0;
      font-size: 0.9rem;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.6; }
    }
  `],
  animations: [
    trigger('flipAnimation', [
      state('front', style({
        transform: 'rotateY(0deg)'
      })),
      state('back', style({
        transform: 'rotateY(180deg)'
      })),
      transition('front <=> back', [
        animate('0.6s ease-in-out')
      ])
    ])
  ]
})
export class CardFlipComponent implements OnInit {
  @Input() question: any;
  @Input() points: number = 0;
  @Output() answered = new EventEmitter<{ selectedIndex: number; isCorrect: boolean }>();

  flipState = 'front';
  displayMode = 'question';
  selectedChoice: number | null = null;
  isCorrect = false;
  correctAnswerText = '';

  ngOnInit(): void {}

  onCardClick(): void {
    if (this.flipState === 'front') {
      this.flipState = 'back';
    }
  }

  selectChoice(event: Event, index: number): void {
    event.stopPropagation();
    this.selectedChoice = index;
    this.isCorrect = index === this.question.correctAnswer;
    this.correctAnswerText = this.question.choices[this.question.correctAnswer];
    this.displayMode = 'feedback';

    setTimeout(() => {
      this.answered.emit({
        selectedIndex: index,
        isCorrect: this.isCorrect
      });
    }, 1500);
  }
}
