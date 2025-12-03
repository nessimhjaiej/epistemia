import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AudioService } from '../../../core/services/audio.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <h1>Epistémia</h1>
            <p class="tagline">Digital Board Game</p>
          </div>
          
          <nav class="nav">
            <a routerLink="/home" routerLinkActive="active">Home</a>
            <a routerLink="/menu" routerLinkActive="active">Play</a>
          </nav>

          <div class="header-actions">
            <button class="mute-btn" (click)="toggleMute()" [class.muted]="isMuted">
              {{ isMuted ? '🔇' : '🔊' }}
            </button>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      background: linear-gradient(135deg, #00625D 0%, #56BF7C 100%);
      padding: 15px 0;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 30px;

      @media (max-width: 768px) {
        gap: 15px;
      }

      @media (max-width: 480px) {
        flex-wrap: wrap;
        gap: 10px;
      }
    }

    .logo {
      flex-shrink: 0;
      h1 {
        margin: 0;
        font-size: 1.8rem;
        color: white;
      }

      .tagline {
        margin: 0;
        font-size: 0.8rem;
        color: rgba(255, 255, 255, 0.9);
      }
    }

    .nav {
      display: flex;
      gap: 20px;
      flex-grow: 1;

      a {
        color: white;
        text-decoration: none;
        font-weight: 600;
        transition: all 0.3s ease;
        padding: 8px 16px;
        border-radius: 6px;

        &:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }

        &.active {
          background-color: #A50606;
          color: #FFDC24;
        }
      }

      @media (max-width: 480px) {
        gap: 10px;
        a {
          font-size: 0.9rem;
          padding: 6px 12px;
        }
      }
    }

    .header-actions {
      display: flex;
      gap: 10px;
    }

    .mute-btn {
      background: rgba(255, 255, 255, 0.2);
      border: 2px solid white;
      color: white;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 1.2rem;
      transition: all 0.3s ease;

      &:hover {
        background: rgba(255, 255, 255, 0.3);
      }

      &.muted {
        background: #A50606;
      }
    }
  `]
})
export class HeaderComponent implements OnInit {
  isMuted = false;

  constructor(private audioService: AudioService) {}

  ngOnInit(): void {
    this.audioService.isMuted$.subscribe(isMuted => {
      this.isMuted = isMuted;
    });
  }

  toggleMute(): void {
    this.audioService.toggleMute();
  }
}
