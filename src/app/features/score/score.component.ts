import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../core/services/game.service';
import { Player } from '../../core/models/game.model';

@Component({
  selector: 'app-score',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="score-container">
      <h2>Current Scores</h2>
      <div class="scores-grid">
        <div *ngFor="let player of players; let i = index" class="score-card" [ngClass]="'rank-' + (i + 1)">
          <div class="rank-badge">{{ i + 1 }}</div>
          <h3>{{ player.name }}</h3>
          <div class="score-display">{{ player.score }}</div>
          <div class="position-display">Position: {{ player.position }}</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .score-container {
      padding: 40px 20px;
      max-width: 1000px;
      margin: 0 auto;
    }

    h2 {
      text-align: center;
      margin-bottom: 40px;
    }

    .scores-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }

    .score-card {
      background: white;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      text-align: center;
      position: relative;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-8px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      }

      &.rank-1 {
        border-top: 4px solid #FFD700;
        background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), transparent);
      }

      &.rank-2 {
        border-top: 4px solid #C0C0C0;
      }

      &.rank-3 {
        border-top: 4px solid #CD7F32;
      }
    }

    .rank-badge {
      position: absolute;
      top: -10px;
      right: 20px;
      width: 40px;
      height: 40px;
      background: #A50606;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 1.2rem;
    }

    h3 {
      margin-bottom: 15px;
      margin-top: 10px;
    }

    .score-display {
      font-size: 2.5rem;
      font-weight: bold;
      color: #A50606;
      margin-bottom: 10px;
    }

    .position-display {
      color: #666;
      font-size: 0.9rem;
    }
  `]
})
export class ScoreComponent implements OnInit {
  players: Player[] = [];

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    const state = this.gameService.getCurrentState();
    this.players = [...state.players].sort((a, b) => b.score - a.score);
  }
}
