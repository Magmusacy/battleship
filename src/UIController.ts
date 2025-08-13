import generateRandomBoard from "./BoardGenerator";
import { renderBoard } from "./boardRenderer";
import GameController, { GameEvent } from "./gameController";

export default class UIController {
  private readonly gameController: GameController;
  private readonly playerBoardElement = document.getElementById(
    "player-board"
  ) as HTMLDivElement;
  private readonly computerBoardElement = document.getElementById(
    "computer-board"
  ) as HTMLDivElement;
  private readonly randomBoardButton = document.querySelector(
    "#random-board-selection button"
  ) as HTMLButtonElement;
  private readonly startGameButton = document.getElementById(
    "start-game"
  ) as HTMLButtonElement;
  private readonly statusElement = document.getElementById(
    "status"
  ) as HTMLDivElement;

  constructor(gameController: GameController) {
    this.gameController = gameController;
    gameController.subscribe(this.handleGameEvent);
    this.renderComputerBoard();
    this.renderPlayerBoard();
    this.setupEventListeners();
  }

  renderComputerBoard() {
    this.computerBoardElement.innerHTML = renderBoard(
      this.gameController.getComputer().gameboard,
      true
    );
  }

  renderPlayerBoard() {
    this.playerBoardElement.innerHTML = renderBoard(
      this.gameController.getPlayer().gameboard
    );
  }

  private handleGameEvent = (event: GameEvent) => {
    switch (event.type) {
      case "gameStarted":
        break;

      case "playerTurn":
        console.log("kolej gracza");
        this.playerBoardElement.classList.add("turn-indicator");
        this.computerBoardElement.classList.remove("turn-indicator");
        this.updateTurnStatus("Your turn", "text-green-500", "text-red-500");
        break;

      case "computerTurn":
        console.log("kolej komputera");
        this.playerBoardElement.classList.remove("turn-indicator");
        this.computerBoardElement.classList.add("turn-indicator");
        this.updateTurnStatus(
          "Computer's turn",
          "text-red-500",
          "text-green-500"
        );
        break;

      case "boardUpdated":
        if (event.data?.playerBoard) {
          this.renderPlayerBoard();
        } else if (event.data?.computerBoard) {
          this.renderComputerBoard();
        }
        break;

      case "gameOver":
        const winnerEmoji = event.data!.winner === "player" ? "🎉" : "💀";
        const winnerColor =
          event.data!.winner === "player" ? "text-green-500" : "text-red-500";
        this.updateTurnStatus(
          `Game over! ${winnerEmoji} ${event.data?.winner} won!`,
          winnerColor,
          winnerColor === "text-green-500" ? "text-red-500" : "text-green-500"
        );
        break;
    }
  };

  private setupEventListeners() {
    this.startGameButton.addEventListener(
      "click",
      this.handleStartGameButtonClick
    );
    this.randomBoardButton.addEventListener(
      "click",
      this.handleRandomBoardGenerator
    );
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

  private handleStartGameButtonClick = (): void => {
    if (this.gameController.getGameState() === "notStarted") {
      this.handleStartGame();
    } else {
      this.handleRestartGame();
    }
  };

  private handleStartGame = (): void => {
    this.gameController.startGame();
    this.randomBoardButton.classList.add("opacity-50", "pointer-events-none");
    this.randomBoardButton.disabled = true;
    this.startGameButton.classList.add(
      "bg-red-500",
      "hover:bg-red-600",
      "focus:ring-red-500"
    );
    this.startGameButton.textContent = "Restart Game";
  };

  private handleRestartGame = (): void => {
    this.startGameButton.classList.remove(
      "bg-red-500",
      "hover:bg-red-600",
      "focus:ring-red-500"
    );
    this.randomBoardButton.disabled = false;
    this.randomBoardButton.classList.remove(
      "opacity-50",
      "pointer-events-none"
    );
    this.startGameButton.disabled = false;
    this.startGameButton.textContent = "Start Game";
    this.gameController.resetGame();
    this.renderPlayerBoard();
    this.renderComputerBoard();
    this.statusElement.textContent = "";
    this.statusElement.classList.remove("text-green-500", "text-red-500");
    this.playerBoardElement.classList.remove("turn-indicator");
    this.computerBoardElement.classList.remove("turn-indicator");
  };

  private handleRandomBoardGenerator = (): void => {
    this.gameController.generateRandomNewPlayerBoard();
    this.renderPlayerBoard();
  };

  private updateTurnStatus = (
    message: string,
    colorOn: string,
    colorOff: string
  ): void => {
    this.statusElement.textContent = message;
    this.statusElement.classList.add(colorOn);
    this.statusElement.classList.remove(colorOff);
  };
}
