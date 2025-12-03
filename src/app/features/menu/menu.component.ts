import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GameService } from '../../core/services/game.service';
import { AudioService } from '../../core/services/audio.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="menu-container">
      <div class="menu-card">
        <h2>Choose Game Mode</h2>
        
        <div class="mode-selector">
          <button 
            class="mode-btn"
            [class.active]="gameMode === 'solo'"
            (click)="selectMode('solo')">
            👤 Solo Play
          </button>
          <button 
            class="mode-btn"
            [class.active]="gameMode === 'team'"
            (click)="selectMode('team')">
            👥 Team Play
          </button>
        </div>

        <div class="player-input" [ngSwitch]="gameMode">
          <div *ngSwitchCase="'solo'">
            <label>Your Name:</label>
            <input 
              type="text" 
              [(ngModel)]="playerName"
              placeholder="Enter your name"
              (keyup.enter)="startGame()">
            <button class="btn btn-primary" (click)="startGame()" [disabled]="!playerName.trim()">
              Start Solo Game
            </button>
          </div>

          <div *ngSwitchCase="'team'">
            <label>Number of Players:</label>
            <select [(ngModel)]="numberOfPlayers">
              <option value="2">2 Players</option>
              <option value="3">3 Players</option>
              <option value="4">4 Players</option>
            </select>

            <div class="player-names">
              <div *ngFor="let i of getPlayerRange()" class="player-input-group">
                <label>Player {{ i + 1 }} Name:</label>
                <input 
                  type="text" 
                  [(ngModel)]="playerNames[i]"
                  [placeholder]="'Player ' + (i + 1)"
                  (keyup.enter)="startGame()">
              </div>
            </div>

            <button class="btn btn-primary" (click)="startGame()" [disabled]="!allPlayersNamed()">
              Start Team Game
            </button>
          </div>
        </div>

        <button class="btn btn-outline" (click)="goHome()" style="margin-top: 20px;">
          Back to Home
        </button>
      </div>
    </div>
  `,
  styles: [`
    .menu-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 80px);
      padding: 20px;
    }

    .menu-card {
      background: white;
      padding: 40px;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
      max-width: 500px;
      width: 100%;

      h2 {
        text-align: center;
        margin-bottom: 30px;
      }
    }

    .mode-selector {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-bottom: 30px;
    }

    .mode-btn {
      padding: 15px 20px;
      background: #EEE7C3;
      border: 2px solid #56BF7C;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: all 0.3s ease;

      &:hover {
        background: #56BF7C;
        color: white;
      }

      &.active {
        background: #A50606;
        color: white;
        border-color: #A50606;
      }
    }

    .player-input {
      display: flex;
      flex-direction: column;
      gap: 15px;
      margin-bottom: 30px;
    }

    .player-input label {
      font-weight: 600;
      color: #272727;
    }

    .player-input input,
    .player-input select {
      padding: 12px;
      border: 2px solid #56BF7C;
      border-radius: 8px;
      font-size: 1rem;
      font-family: inherit;

      &:focus {
        outline: none;
        border-color: #A50606;
        box-shadow: 0 0 8px rgba(165, 6, 6, 0.3);
      }
    }

    .player-names {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .player-input-group {
      display: flex;
      flex-direction: column;
      gap: 5px;

      label {
        font-size: 0.9rem;
      }

      input {
        padding: 10px;
        font-size: 0.95rem;
      }
    }

    .btn {
      width: 100%;
      padding: 12px;
      font-size: 1rem;

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
  `]
})
export class MenuComponent implements OnInit {
  gameMode: 'solo' | 'team' = 'solo';
  playerName = '';
  numberOfPlayers = 2;
  playerNames: string[] = ['', '', '', ''];

  constructor(
    private gameService: GameService,
    private audioService: AudioService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.audioService.playSound('click');
  }

  selectMode(mode: 'solo' | 'team'): void {
    this.gameMode = mode;
    this.audioService.playSound('click');
  }

  startGame(): void {
    if (this.gameMode === 'solo' && this.playerName.trim()) {
      this.gameService.initializeSoloGame(this.playerName);
      this.audioService.playSound('click');
      this.router.navigate(['/board']);
    } else if (this.gameMode === 'team' && this.allPlayersNamed()) {
      const names = this.playerNames.slice(0, this.numberOfPlayers);
      this.gameService.initializeTeamGame(names);
      this.audioService.playSound('click');
      this.router.navigate(['/board']);
    }
  }

  allPlayersNamed(): boolean {
    for (let i = 0; i < this.numberOfPlayers; i++) {
      if (!this.playerNames[i].trim()) return false;
    }
    return true;
  }

  getPlayerRange(): number[] {
    return Array(this.numberOfPlayers).fill(0).map((_, i) => i);
  }

  goHome(): void {
    this.router.navigate(['/home']);
  }
}
