import { AIStrategy, RandomAIStrategy } from "./aiStrategy";
import { renderBoard } from "./boardRenderer";
import Player from "./player";
import Point from "./point";

export default class GameController {
  private gameState: "playerTurn" | "computerTurn" | "notStarted" | "gameOver" =
    "notStarted";
  private player;
  private playerBoardElement = document.getElementById(
    "player-board"
  ) as HTMLDivElement;
  private computer;
  private computerBoardElement = document.getElementById(
    "computer-board"
  ) as HTMLDivElement;
  private aiStrategy: AIStrategy;

  constructor(
    player: Player,
    computer: Player,
    aiStrategy: AIStrategy = new RandomAIStrategy()
  ) {
    this.player = player;
    this.computer = computer;
    this.setupEventListeners();
    this.renderComputerBoard();
    this.renderPlayerBoard();
    this.aiStrategy = aiStrategy;
  }

  private setupEventListeners() {
    document.addEventListener("click", this.handleClick);
  }

  private handleClick = (event: Event) => {
    const target = event.target as HTMLElement;
    if (target.dataset.x && target.dataset.y) {
      const x = parseInt(target.dataset.x);
      const y = parseInt(target.dataset.y);
      if (
        this.gameState === "playerTurn" &&
        target.dataset.boardId === this.computer.gameboard.id
      ) {
        this.playerTurn(x, y);
      }
    }
  };

  private playerTurn(x: number, y: number): void {
    const point = new Point(x, y);
    if (this.computer.gameboard.hasHit(point)) return;
    this.computer.gameboard.receiveAttack(point);
    this.renderComputerBoard();
    if (this.isGameOver()) {
      document.removeEventListener("click", this.handleClick);
      console.log("Player won");
      return;
    }

    setTimeout(() => {
      this.gameState = "computerTurn";
      this.computerTurn();
    }, 100);
  }

  private computerTurn(): void {
    let attackPoint: Point = this.aiStrategy.getAttackPoint(
      this.player.gameboard
    );

    this.player.gameboard.receiveAttack(attackPoint);
    this.renderPlayerBoard();
    if (this.isGameOver()) {
      console.log("Computer won");
      document.removeEventListener("click", this.handleClick);
      return;
    }

    this.gameState = "playerTurn";
  }

  private isGameOver() {
    if (this.gameState === "computerTurn") {
      return this.player.gameboard.allShipsSunk();
    } else {
      return this.computer.gameboard.allShipsSunk();
    }
  }

  // dodaj false zeby nie pokazywac elementow
  renderComputerBoard() {
    this.computerBoardElement.innerHTML = renderBoard(this.computer.gameboard);
  }

  renderPlayerBoard() {
    this.playerBoardElement.innerHTML = renderBoard(this.player.gameboard);
  }
}
