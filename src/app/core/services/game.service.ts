import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { GameState, Player, Question } from '../models/game.model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private gameStateSubject = new BehaviorSubject<GameState>({
    mode: 'solo',
    players: [],
    currentPlayerIndex: 0,
    gameStatus: 'menu',
    currentQuestion: null,
    diceResult: 0
  });

  gameState$: Observable<GameState> = this.gameStateSubject.asObservable();

  constructor() {}

  initializeSoloGame(playerName: string): void {
    const player: Player = {
      id: '1',
      name: playerName,
      position: 0,
      score: 0,
      isActive: true
    };

    this.gameStateSubject.next({
      mode: 'solo',
      players: [player],
      currentPlayerIndex: 0,
      gameStatus: 'playing',
      currentQuestion: null,
      diceResult: 0
    });
  }

  initializeTeamGame(playerNames: string[]): void {
    const players: Player[] = playerNames.map((name, index) => ({
      id: `player-${index}`,
      name,
      position: 0,
      score: 0,
      isActive: true
    }));

    this.gameStateSubject.next({
      mode: 'team',
      players,
      currentPlayerIndex: 0,
      gameStatus: 'playing',
      currentQuestion: null,
      diceResult: 0
    });
  }

  rollDice(): number {
    const result = Math.floor(Math.random() * 6) + 1;
    const currentState = this.gameStateSubject.value;
    this.gameStateSubject.next({
      ...currentState,
      diceResult: result
    });
    return result;
  }

  movePlayer(steps: number): void {
    const currentState = this.gameStateSubject.value;
    const players = [...currentState.players];
    players[currentState.currentPlayerIndex].position += steps;

    this.gameStateSubject.next({
      ...currentState,
      players
    });
  }

  updatePlayerScore(playerId: string, points: number): void {
    const currentState = this.gameStateSubject.value;
    const players = [...currentState.players];
    const playerIndex = players.findIndex(p => p.id === playerId);

    if (playerIndex !== -1) {
      players[playerIndex].score += points;
    }

    this.gameStateSubject.next({
      ...currentState,
      players
    });
  }

  setCurrentQuestion(question: Question | null): void {
    const currentState = this.gameStateSubject.value;
    this.gameStateSubject.next({
      ...currentState,
      currentQuestion: question
    });
  }

  nextTurn(): void {
    const currentState = this.gameStateSubject.value;
    const nextIndex = (currentState.currentPlayerIndex + 1) % currentState.players.length;

    this.gameStateSubject.next({
      ...currentState,
      currentPlayerIndex: nextIndex,
      diceResult: 0,
      currentQuestion: null
    });
  }

  endGame(): void {
    const currentState = this.gameStateSubject.value;
    this.gameStateSubject.next({
      ...currentState,
      gameStatus: 'finished'
    });
  }

  resetGame(): void {
    this.gameStateSubject.next({
      mode: 'solo',
      players: [],
      currentPlayerIndex: 0,
      gameStatus: 'menu',
      currentQuestion: null,
      diceResult: 0
    });
  }

  getCurrentState(): GameState {
    return this.gameStateSubject.value;
  }
}
