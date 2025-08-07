import { renderBoard } from "./boardRenderer";
import GameController, { GameEvent } from "./gameController";

export default class UIController {
  private gameController: GameController;
  private playerBoardElement = document.getElementById(
    "player-board"
  ) as HTMLDivElement;
  private computerBoardElement = document.getElementById(
    "computer-board"
  ) as HTMLDivElement;

  constructor(gameController: GameController) {
    this.gameController = gameController;
    gameController.subscribe(this.handleGameEvent);
    this.renderComputerBoard();
    this.renderPlayerBoard();
    this.setupEventListeners();
  }

  handleGameEvent(event: GameEvent) {
    switch (event.type) {
      case "gameStarted":
        break;

      case "playerTurn":
        console.log("kolej gracza");
        break;

      case "computerTurn":
        console.log("kolej komputra");
        break;

      case "boardUpdated":
        if (event.data?.playerBoard) {
          this.renderPlayerBoard();
        } else if (event.data?.computerBoard) {
          this.renderComputerBoard();
        }
        break;

      case "gameOver":
        console.log(event.data?.winner);
        break;
    }
  }

  // dodaj false zeby nie pokazywac elementow
  renderComputerBoard() {
    this.computerBoardElement.innerHTML = renderBoard(
      this.gameController.getComputer().gameboard
    );
  }

  renderPlayerBoard() {
    this.playerBoardElement.innerHTML = renderBoard(
      this.gameController.getPlayer().gameboard
    );
  }

  private setupEventListeners() {
    document.addEventListener("click", this.handleBoardClick);
  }

  private handleBoardClick = (event: Event) => {
    const target = event.target as HTMLElement;
    if (target.dataset.x && target.dataset.y) {
      const x = parseInt(target.dataset.x);
      const y = parseInt(target.dataset.y);
      if (
        this.gameController.getGameState() === "playerTurn" &&
        target.dataset.boardId ===
          this.gameController.getComputer().gameboard.id
      ) {
        this.gameController.playerAttack(x, y);
      }
    }
  };
}
