import Player from "./player";
import "../src/styles.css";
import { PlayerType } from "./playertype";
import GameController from "./gameController";
import UIController from "./UIController";
import generateRandomBoard from "./BoardGenerator";

const player = new Player(PlayerType.Human, generateRandomBoard());
const computer = new Player(PlayerType.Computer, generateRandomBoard());
const gameController = new GameController(player, computer);
const uiController = new UIController(gameController);

const randomBoardButton = document.querySelector(
  "#random-board-selection button"
) as HTMLButtonElement;
randomBoardButton.addEventListener("click", (e) => {
  player.gameboard = generateRandomBoard();
  uiController.renderPlayerBoard();
});
