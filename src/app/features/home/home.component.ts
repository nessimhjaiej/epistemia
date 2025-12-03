import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="home-container">
      <section class="hero">
        <div class="hero-content">
          <h1>Epistémia</h1>
          <p class="subtitle">Explore the Digital Board Game of Knowledge</p>
          <p class="description">
            Challenge your epistemological knowledge through an interactive board game.
            Answer questions, advance on the board, and compete for the top podium!
          </p>
          <div class="cta-buttons">
            <button class="btn btn-primary" routerLink="/menu">Start Playing</button>
            <button class="btn btn-secondary">Learn More</button>
          </div>
        </div>
        <div class="hero-image">
          <div class="logo-placeholder">📚</div>
        </div>
      </section>

      <section class="features">
        <div class="container">
          <h2>Game Modes</h2>
          <div class="feature-grid">
            <div class="feature-card">
              <div class="feature-icon">👤</div>
              <h3>Solo Mode</h3>
              <p>Play alone and challenge yourself to reach the highest score!</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">👥</div>
              <h3>Team Mode</h3>
              <p>Play with up to 4 players and compete in real-time battles!</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🎲</div>
              <h3>Dynamic Gameplay</h3>
              <p>Roll the dice, answer questions, and climb the board strategically!</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🏆</div>
              <h3>Podium Rewards</h3>
              <p>Earn medals and see your name on the hall of fame!</p>
            </div>
          </div>
        </div>
      </section>

      <section class="how-to-play">
        <div class="container">
          <h2>How to Play</h2>
          <div class="steps">
            <div class="step">
              <div class="step-number">1</div>
              <h3>Choose Your Mode</h3>
              <p>Select between Solo or Team mode</p>
            </div>
            <div class="step">
              <div class="step-number">2</div>
              <h3>Roll the Dice</h3>
              <p>Roll to move your pawn forward</p>
            </div>
            <div class="step">
              <div class="step-number">3</div>
              <h3>Answer Questions</h3>
              <p>Correct answers earn you points!</p>
            </div>
            <div class="step">
              <div class="step-number">4</div>
              <h3>Reach the End</h3>
              <p>First to complete the board wins!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      width: 100%;
    }

    .hero {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
      align-items: center;
      padding: 60px 20px;
      max-width: 1200px;
      margin: 0 auto;

      @media (max-width: 768px) {
        grid-template-columns: 1fr;
        padding: 40px 20px;
        gap: 30px;
      }
    }

    .hero-content h1 {
      font-size: 3.5rem;
      margin-bottom: 10px;

      @media (max-width: 768px) {
        font-size: 2.5rem;
      }
    }

    .subtitle {
      font-size: 1.3rem;
      color: #56BF7C;
      font-weight: 600;
      margin-bottom: 15px;
    }

    .description {
      font-size: 1rem;
      color: #272727;
      margin-bottom: 30px;
      line-height: 1.8;
    }

    .cta-buttons {
      display: flex;
      gap: 15px;

      @media (max-width: 480px) {
        flex-direction: column;
      }
    }

    .hero-image {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .logo-placeholder {
      font-size: 6rem;
      animation: bounce 2s infinite;
    }

    .features {
      background: rgba(255, 255, 255, 0.7);
      padding: 60px 20px;

      h2 {
        text-align: center;
        margin-bottom: 40px;
      }
    }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;

      @media (max-width: 1024px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (max-width: 480px) {
        grid-template-columns: 1fr;
      }
    }

    .feature-card {
      background: white;
      padding: 30px;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-8px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      }

      .feature-icon {
        font-size: 2.5rem;
        margin-bottom: 15px;
      }

      h3 {
        margin-bottom: 10px;
      }

      p {
        margin: 0;
        color: #666;
        font-size: 0.9rem;
      }
    }

    .how-to-play {
      padding: 60px 20px;

      h2 {
        text-align: center;
        margin-bottom: 40px;
      }
    }

    .steps {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      max-width: 1000px;
      margin: 0 auto;

      @media (max-width: 768px) {
        grid-template-columns: repeat(2, 1fr);
      }

      @media (max-width: 480px) {
        grid-template-columns: 1fr;
      }
    }

    .step {
      background: white;
      padding: 30px;
      border-radius: 12px;
      text-align: center;
      position: relative;

      .step-number {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #A50606 0%, #B4304A 100%);
        color: white;
        border-radius: 50%;
        font-size: 1.5rem;
        font-weight: bold;
        margin-bottom: 15px;
      }

      h3 {
        margin-bottom: 10px;
      }

      p {
        margin: 0;
        color: #666;
      }
    }

    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }
  `]
})
export class HomeComponent {}
