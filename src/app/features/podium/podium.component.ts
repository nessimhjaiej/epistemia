import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GameService } from '../../core/services/game.service';
import { Player } from '../../core/models/game.model';

@Component({
  selector: 'app-podium',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="podium-container">
      <div class="podium-header">
        <h1>🏆 FINAL STANDINGS 🏆</h1>
        <p class="subtitle">Congratulations to our champions!</p>
      </div>

      <div class="podium-section">
        <div class="podium-stages">
          <!-- Second Place -->
          <div class="podium-stage stage-2" *ngIf="secondPlace">
            <div class="medal">🥈</div>
            <div class="stage-content">
              <div class="stage-number">2nd</div>
              <h2>{{ secondPlace.name }}</h2>
              <p class="score">{{ secondPlace.score }} pts</p>
            </div>
          </div>

          <!-- First Place -->
          <div class="podium-stage stage-1" *ngIf="firstPlace">
            <div class="medal">🥇</div>
            <div class="stage-content">
              <div class="stage-number">1st</div>
              <h2>{{ firstPlace.name }}</h2>
              <p class="score">{{ firstPlace.score }} pts</p>
            </div>
          </div>

          <!-- Third Place -->
          <div class="podium-stage stage-3" *ngIf="thirdPlace">
            <div class="medal">🥉</div>
            <div class="stage-content">
              <div class="stage-number">3rd</div>
              <h2>{{ thirdPlace.name }}</h2>
              <p class="score">{{ thirdPlace.score }} pts</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Full Standings -->
      <div class="standings-section">
        <h2>Final Standings</h2>
        <div class="standings-table">
          <div class="standings-header">
            <span>Rank</span>
            <span>Player</span>
            <span>Score</span>
            <span>Position</span>
          </div>
          <div *ngFor="let player of allPlayers; let i = index" class="standings-row">
            <span class="rank">{{ i + 1 }}</span>
            <span class="name">{{ player.name }}</span>
            <span class="score">{{ player.score }}</span>
            <span class="position">{{ player.position }}/100</span>
          </div>
        </div>
      </div>

      <!-- Actions -->
      <div class="actions">
        <button class="btn btn-primary" (click)="playAgain()">Play Again</button>
        <button class="btn btn-secondary" (click)="goHome()">Back to Home</button>
      </div>

      <!-- Congratulations Message -->
      <div class="congratulations" *ngIf="firstPlace">
        <h3>Congratulations {{ firstPlace.name }}! 🎉</h3>
        <p>{{ getCongratulationMessage(firstPlace.score) }}</p>
      </div>
    </div>
  `,
  styles: [`
    .podium-container {
      padding: 40px 20px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .podium-header {
      text-align: center;
      margin-bottom: 50px;

      h1 {
        font-size: 2.8rem;
        margin-bottom: 10px;
        animation: bounce 0.6s infinite;
      }

      .subtitle {
        font-size: 1.2rem;
        color: #56BF7C;
      }
    }

    .podium-section {
      margin-bottom: 50px;
    }

    .podium-stages {
      display: flex;
      justify-content: center;
      align-items: flex-end;
      gap: 20px;
      margin-bottom: 40px;
      flex-wrap: wrap;

      @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
      }
    }

    .podium-stage {
      background: white;
      border-radius: 12px;
      padding: 20px;
      text-align: center;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-8px);
      }

      .medal {
        font-size: 3rem;
        margin-bottom: 10px;
      }

      .stage-content {
        padding: 15px;
      }

      .stage-number {
        font-size: 1.5rem;
        font-weight: bold;
        color: #A50606;
        margin-bottom: 5px;
      }

      h2 {
        margin: 10px 0;
        font-size: 1.5rem;
      }

      .score {
        font-size: 1.3rem;
        font-weight: bold;
        color: #56BF7C;
      }

      &.stage-1 {
        order: 2;
        min-width: 200px;
        border-top: 4px solid #FFD700;
      }

      &.stage-2 {
        order: 1;
        min-width: 160px;
        border-top: 4px solid #C0C0C0;
      }

      &.stage-3 {
        order: 3;
        min-width: 160px;
        border-top: 4px solid #CD7F32;
      }
    }

    .standings-section {
      background: white;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      margin-bottom: 30px;

      h2 {
        margin-bottom: 20px;
        text-align: center;
      }
    }

    .standings-table {
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    .standings-header {
      display: grid;
      grid-template-columns: 80px 1fr 100px 100px;
      gap: 15px;
      padding: 15px;
      background: #F6F6E9;
      border-radius: 8px 8px 0 0;
      font-weight: 700;
      color: #A50606;
      border-bottom: 2px solid #A50606;

      @media (max-width: 480px) {
        grid-template-columns: 50px 1fr 60px 60px;
        font-size: 0.9rem;
        gap: 10px;
        padding: 10px;
      }
    }

    .standings-row {
      display: grid;
      grid-template-columns: 80px 1fr 100px 100px;
      gap: 15px;
      padding: 15px;
      border-bottom: 1px solid #EEE;
      align-items: center;

      @media (max-width: 480px) {
        grid-template-columns: 50px 1fr 60px 60px;
        font-size: 0.9rem;
        gap: 10px;
        padding: 10px;
      }

      &:last-child {
        border-bottom: none;
      }

      &:nth-child(even) {
        background: rgba(238, 231, 195, 0.3);
      }

      .rank {
        font-weight: bold;
        color: #A50606;
      }

      .name {
        font-weight: 600;
      }

      .score {
        font-weight: bold;
        color: #56BF7C;
      }

      .position {
        color: #999;
      }
    }

    .congratulations {
      background: linear-gradient(135deg, #A50606 0%, #B4304A 100%);
      color: white;
      padding: 30px;
      border-radius: 12px;
      text-align: center;
      margin: 30px 0;
      box-shadow: 0 8px 24px rgba(165, 6, 6, 0.3);

      h3 {
        margin-bottom: 15px;
        font-size: 1.8rem;
        color: white;
      }

      p {
        margin: 0;
        font-size: 1.1rem;
        color: rgba(255, 255, 255, 0.95);
      }
    }

    .actions {
      display: flex;
      gap: 15px;
      justify-content: center;
      flex-wrap: wrap;

      .btn {
        padding: 15px 30px;
        font-size: 1rem;
        min-width: 200px;
      }
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
  `]
})
export class PodiumComponent implements OnInit {
  allPlayers: Player[] = [];
  firstPlace: Player | null = null;
  secondPlace: Player | null = null;
  thirdPlace: Player | null = null;

  constructor(
    private gameService: GameService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const state = this.gameService.getCurrentState();
    this.allPlayers = [...state.players].sort((a, b) => b.score - a.score);

    if (this.allPlayers.length > 0) this.firstPlace = this.allPlayers[0];
    if (this.allPlayers.length > 1) this.secondPlace = this.allPlayers[1];
    if (this.allPlayers.length > 2) this.thirdPlace = this.allPlayers[2];
  }

  getCongratulationMessage(score: number): string {
    if (score >= 500) {
      return 'You\'re an epistemology master! Outstanding performance!';
    } else if (score >= 300) {
      return 'Excellent work! You really know your stuff!';
    } else if (score >= 150) {
      return 'Great job! You\'ve shown solid knowledge!';
    } else {
      return 'Good effort! Keep learning and play again!';
    }
  }

  playAgain(): void {
    this.gameService.resetGame();
    this.router.navigate(['/menu']);
  }

  goHome(): void {
    this.gameService.resetGame();
    this.router.navigate(['/home']);
  }
}
