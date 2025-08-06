import { AIStrategy, RandomAIStrategy } from "./aiStrategy";
import { renderBoard } from "./boardRederer";
import Player from "./player";
import Point from "./point";

export default class GameController {
  private gameState: "playerTurn" | "computerTurn" = "playerTurn";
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
    document.addEventListener("click", (event) => {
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
    });
  }

  private playerTurn(x: number, y: number): void {
    const point = new Point(x, y);
    if (this.computer.gameboard.hasHit(point)) return;
    this.computer.gameboard.receiveAttack(point);
    this.renderComputerBoard();
    this.gameState = "computerTurn";

    setTimeout(() => {
      this.computerTurn();
    }, 100);
  }

  private computerTurn(): void {
    let attackPoint: Point = this.aiStrategy.getAttackPoint(
      this.player.gameboard
    );

    this.player.gameboard.receiveAttack(attackPoint);
    this.renderPlayerBoard();
    this.gameState = "playerTurn";
  }

  // dodaj false zeby nie pokazywac elementow
  private renderComputerBoard() {
    this.computerBoardElement.innerHTML = renderBoard(this.computer.gameboard);
  }

  private renderPlayerBoard() {
    this.playerBoardElement.innerHTML = renderBoard(this.player.gameboard);
  }
}
