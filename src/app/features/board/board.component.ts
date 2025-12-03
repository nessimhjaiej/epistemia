import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GameService } from '../../core/services/game.service';
import { QuestionService } from '../../core/services/question.service';
import { AudioService } from '../../core/services/audio.service';
import { GameState, Player } from '../../core/models/game.model';
import { Subject, takeUntil } from 'rxjs';
import { DiceComponent } from '../../shared/components/dice/dice.component';
import { CardFlipComponent } from '../../shared/components/card-flip/card-flip.component';
import { TimerComponent } from '../../shared/components/timer/timer.component';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, DiceComponent, CardFlipComponent, TimerComponent],
  template: `
    <div class="board-container">
      <div class="board-header">
        <h2>{{ gameState?.mode === 'solo' ? 'Solo Game' : 'Team Game' }}</h2>
        <div class="current-player">
          Current Player: <strong>{{ currentPlayer?.name }}</strong>
        </div>
      </div>

      <div class="game-layout">
        <!-- Game Board -->
        <div class="board-section">
          <div class="board-visual">
            <div class="board-grid">
              <div *ngFor="let cell of boardCells; let i = index" 
                   class="board-cell"
                   [ngClass]="'cell-' + cell.color"
                   (click)="selectCell(i)">
                {{ cell.number }}
                <div class="pawn-container" *ngFor="let player of playersAtCell(i)">
                  <div class="pawn" [style.background]="getPlayerColor(player.id)">
                    {{ player.name.charAt(0) }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="sidebar">
          <!-- Current Player Info -->
          <div class="player-info-card">
            <h3>Current Player</h3>
            <div class="player-details">
              <div class="player-name">{{ currentPlayer?.name }}</div>
              <div class="player-stats">
                <span>Position: {{ currentPlayer?.position }}</span>
                <span>Score: {{ currentPlayer?.score }}</span>
              </div>
            </div>
          </div>

          <!-- Dice -->
          <div class="dice-card">
            <app-dice (rolled)="onDiceRoll($event)"></app-dice>
          </div>

          <!-- Question Display -->
          <div *ngIf="gameState?.currentQuestion" class="question-card">
            <app-card-flip 
              [question]="gameState?.currentQuestion || {}"
              [points]="getQuestionPoints()"
              (answered)="onAnswered($event)">
            </app-card-flip>
          </div>

          <!-- Scores -->
          <div class="scores-card">
            <h3>Scores</h3>
            <div class="scores-list">
              <div *ngFor="let player of gameState?.players" class="score-item">
                <span class="player-name-score">{{ player.name }}</span>
                <span class="score-value">{{ player.score }}</span>
              </div>
            </div>
          </div>

          <!-- Controls -->
          <div class="controls">
            <button class="btn btn-secondary" (click)="endGame()">End Game</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .board-container {
      padding: 20px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .board-header {
      text-align: center;
      margin-bottom: 30px;

      h2 {
        margin-bottom: 10px;
      }

      .current-player {
        font-size: 1.1rem;
        color: #56BF7C;
        font-weight: 600;
      }
    }

    .game-layout {
      display: grid;
      grid-template-columns: 1fr 350px;
      gap: 30px;

      @media (max-width: 1024px) {
        grid-template-columns: 1fr;
      }
    }

    .board-section {
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .board-visual {
      background: linear-gradient(135deg, #EEE7C3 0%, #F6F6E9 100%);
      border-radius: 8px;
      padding: 20px;
    }

    .board-grid {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 10px;

      @media (max-width: 768px) {
        grid-template-columns: repeat(6, 1fr);
        gap: 8px;
      }

      @media (max-width: 480px) {
        grid-template-columns: repeat(4, 1fr);
        gap: 5px;
      }
    }

    .board-cell {
      aspect-ratio: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
      position: relative;
      border: 2px solid transparent;
      transition: all 0.3s ease;
      min-height: 60px;

      &:hover {
        transform: scale(1.05);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      &.cell-green {
        background: linear-gradient(135deg, #56BF7C, #A8FFD6);
        color: #00625D;
      }

      &.cell-yellow {
        background: #FFDC24;
        color: #A50606;
      }

      &.cell-red {
        background: #A50606;
        color: white;
      }

      &.cell-white {
        background: white;
        color: #272727;
        border-color: #A50606;
      }

      &.cell-blue {
        background: #0099CC;
        color: white;
      }

      &.cell-orange {
        background: #FF9900;
        color: white;
      }
    }

    .pawn-container {
      position: absolute;
      bottom: 2px;
      right: 2px;
    }

    .pawn {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.7rem;
      font-weight: bold;
      color: white;
      border: 1px solid white;
    }

    .sidebar {
      display: flex;
      flex-direction: column;
      gap: 20px;

      @media (max-width: 1024px) {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
      }

      @media (max-width: 480px) {
        display: flex;
        flex-direction: column;
      }
    }

    .player-info-card,
    .dice-card,
    .question-card,
    .scores-card {
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .player-details {
      margin-top: 15px;
    }

    .player-name {
      font-size: 1.3rem;
      font-weight: bold;
      color: #A50606;
      margin-bottom: 10px;
    }

    .player-stats {
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 0.95rem;
      color: #666;
    }

    .dice-card {
      padding: 15px;
      text-align: center;
    }

    .question-card {
      display: flex;
      justify-content: center;
      padding: 15px;
    }

    .scores-card {
      h3 {
        margin-bottom: 15px;
        font-size: 1.1rem;
      }
    }

    .scores-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .score-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px;
      background: #F6F6E9;
      border-radius: 6px;
      border-left: 4px solid #56BF7C;
    }

    .player-name-score {
      font-weight: 600;
      color: #272727;
    }

    .score-value {
      background: #A50606;
      color: white;
      padding: 4px 12px;
      border-radius: 4px;
      font-weight: bold;
    }

    .controls {
      display: flex;
      gap: 10px;

      .btn {
        flex: 1;
      }
    }
  `]
})
export class BoardComponent implements OnInit, OnDestroy {
  gameState: GameState | null = null;
  currentPlayer: Player | null = null;
  boardCells: any[] = [];
  private destroy$ = new Subject<void>();

  private playerColors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3'];

  constructor(
    private gameService: GameService,
    private questionService: QuestionService,
    private audioService: AudioService,
    private router: Router
  ) {
    this.initializeBoard();
  }

  ngOnInit(): void {
    this.gameService.gameState$
      .pipe(takeUntil(this.destroy$))
      .subscribe(state => {
        this.gameState = state;
        this.currentPlayer = state.players[state.currentPlayerIndex] || null;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeBoard(): void {
    this.boardCells = [];
    const cellTypes = ['green', 'yellow', 'red', 'white', 'blue', 'orange'];
    
    for (let i = 1; i <= 100; i++) {
      const colorIndex = (i - 1) % cellTypes.length;
      this.boardCells.push({
        number: i,
        color: cellTypes[colorIndex],
        type: this.getCellType(colorIndex)
      });
    }
  }

  private getCellType(colorIndex: number): string {
    const types = ['easy', 'medium', 'hard', 'random', 'fauxPas', 'risk'];
    return types[colorIndex];
  }

  onDiceRoll(result: number): void {
    if (!this.gameState || !this.currentPlayer) return;
    
    this.audioService.playSound('dice');
    this.gameService.movePlayer(result);

    // Generate question based on cell color
    const cellType = this.boardCells[this.currentPlayer.position + result - 1]?.type || 'easy';
    this.questionService.getRandomQuestion(cellType)
      .pipe(takeUntil(this.destroy$))
      .subscribe(question => {
        this.gameService.setCurrentQuestion(question);
      });
  }

  onAnswered(result: { selectedIndex: number; isCorrect: boolean }): void {
    if (!this.gameState || !this.currentPlayer) return;

    const points = result.isCorrect ? this.getQuestionPoints() : 0;
    
    if (result.isCorrect) {
      this.audioService.playSound('correct');
      this.gameService.updatePlayerScore(this.currentPlayer.id, points);
    } else {
      this.audioService.playSound('wrong');
    }

    // Move to next turn
    setTimeout(() => {
      this.gameService.nextTurn();
    }, 2000);
  }

  getQuestionPoints(): number {
    if (!this.gameState?.currentQuestion) return 0;
    
    switch (this.gameState.currentQuestion.category) {
      case 'easy': return 1;
      case 'medium': return 3;
      case 'hard': return 5;
      case 'random': return 5;
      case 'risk': return 10;
      case 'fauxPas': return -5;
      default: return 0;
    }
  }

  playersAtCell(cellIndex: number): Player[] {
    return this.gameState?.players.filter(p => p.position === cellIndex) || [];
  }

  getPlayerColor(playerId: string): string {
    const index = this.gameState?.players.findIndex(p => p.id === playerId) || 0;
    return this.playerColors[index % this.playerColors.length];
  }

  selectCell(index: number): void {
    // Optional: allow manual navigation for demo purposes
  }

  endGame(): void {
    this.audioService.playSound('gameOver');
    this.gameService.endGame();
    this.router.navigate(['/podium']);
  }
}
