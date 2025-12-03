export interface Question {
  id: string;
  category: 'easy' | 'medium' | 'hard' | 'random' | 'risk' | 'fauxPas';
  text: string;
  choices: string[];
  correctAnswer: number;
}

export interface Player {
  id: string;
  name: string;
  position: number;
  score: number;
  isActive: boolean;
}

export interface GameState {
  mode: 'solo' | 'team';
  players: Player[];
  currentPlayerIndex: number;
  gameStatus: 'menu' | 'playing' | 'finished';
  currentQuestion: Question | null;
  diceResult: number;
}

export interface BoardCase {
  number: number;
  color: 'green' | 'yellow' | 'red' | 'white' | 'blue' | 'orange';
  type: 'easy' | 'medium' | 'hard' | 'random' | 'fauxPas' | 'risk';
  points: number;
}

export interface GameResult {
  players: Player[];
  winner: Player;
  timestamp: Date;
}
