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

  constructor(player: Player, computer: Player) {
    this.player = player;
    this.computer = computer;
    this.setupEventListeners();
    this.renderComputerBoard();
    this.renderPlayerBoard();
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
        )
          this.computer.gameboard.receiveAttack(new Point(x, y));
        this.renderComputerBoard();
      }
    });
  }

  // dodaj false zeby nie pokazywac elementow
  private renderComputerBoard() {
    this.computerBoardElement.innerHTML = renderBoard(this.computer.gameboard);
  }

  private renderPlayerBoard() {
    this.playerBoardElement.innerHTML = renderBoard(this.player.gameboard);
  }
}
