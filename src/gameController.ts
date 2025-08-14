import { AIStrategy, RandomAIStrategy, SmartAIStrategy } from "./AIStrategy";
import generateRandomBoard from "./BoardGenerator";
import { renderBoard } from "./boardRenderer";
import Gameboard from "./gameboard";
import Player from "./player";
import Point from "./point";

export interface GameEvent {
  type:
    | "playerTurn"
    | "computerTurn"
    | "gameStarted"
    | "gameOver"
    | "boardUpdated";
  data?: {
    winner?: "player" | "computer";
    playerBoard?: Gameboard;
    computerBoard?: Gameboard;
  };
}

export default class GameController {
  private gameState: "playerTurn" | "computerTurn" | "notStarted" | "gameOver" =
    "notStarted";
  private player;
  private computer;
  private aiStrategy: AIStrategy;
  private observers: Array<(gameEvent: GameEvent) => void> = [];

  constructor(
    player: Player,
    computer: Player,
    aiStrategy: AIStrategy = new SmartAIStrategy()
  ) {
    this.player = player;
    this.computer = computer;
    this.aiStrategy = aiStrategy;
  }

  subscribe(callback: (event: GameEvent) => void): void {
    this.observers.push(callback);
  }

  unsubscribe(callback: (event: GameEvent) => void): void {
    this.observers = this.observers.filter((obs) => obs !== callback);
  }

  private emit(event: GameEvent): void {
    this.observers.forEach((obs) => obs(event));
  }

  startGame(): void {
    this.gameState = "playerTurn";
    this.emit({
      type: "gameStarted",
      data: {
        playerBoard: this.player.gameboard,
        computerBoard: this.computer.gameboard,
      },
    });
    this.emit({
      type: "playerTurn",
    });
  }

  resetGame(): void {
    this.gameState = "notStarted";
    this.player.gameboard = generateRandomBoard();
    this.computer.gameboard = generateRandomBoard();
  }

  playerAttack(x: number, y: number): void {
    if (this.gameState !== "playerTurn") return;

    const point = new Point(x, y);
    if (this.computer.gameboard.hasHit(point)) return;
    this.computer.gameboard.receiveAttack(point);

    this.emit({
      type: "boardUpdated",
      data: {
        computerBoard: this.computer.gameboard,
      },
    });

    if (this.computer.gameboard.allShipsSunk()) {
      this.gameState = "gameOver";
      this.emit({
        type: "gameOver",
        data: {
          winner: "player",
        },
      });
      return;
    } else {
      this.gameState = "computerTurn";
      this.emit({
        type: "computerTurn",
      });

      setTimeout(() => this.computerAttack(), 600);
    }
  }

  private computerAttack(): void {
    const attackPoint = this.aiStrategy.getAttackPoint(this.player.gameboard);
    this.player.gameboard.receiveAttack(attackPoint);
    this.emit({
      type: "boardUpdated",
      data: {
        playerBoard: this.player.gameboard,
      },
    });

    if (this.player.gameboard.allShipsSunk()) {
      this.gameState = "gameOver";
      this.emit({
        type: "gameOver",
        data: {
          winner: "computer",
        },
      });
    } else {
      this.gameState = "playerTurn";
      this.emit({
        type: "playerTurn",
      });
    }
  }

  private isGameOver() {
    if (this.gameState === "computerTurn") {
      return this.player.gameboard.allShipsSunk();
    } else {
      return this.computer.gameboard.allShipsSunk();
    }
  }

  generateRandomNewPlayerBoard() {
    if (this.gameState === "notStarted") {
      this.player.gameboard = generateRandomBoard();
    }
  }

  getGameState() {
    return this.gameState;
  }

  getPlayer() {
    return this.player;
  }

  getComputer() {
    return this.computer;
  }
}
