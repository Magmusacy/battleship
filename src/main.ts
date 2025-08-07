import Player from "./player";
import "../src/styles.css";
import { PlayerType } from "./playertype";
import GameController from "./gameController";
import generateRandomBoard from "./boardGenerator";

const player = new Player(PlayerType.Human, generateRandomBoard());
const computer = new Player(PlayerType.Computer, generateRandomBoard());
const gameController = new GameController(player, computer);

const randomBoardButton = document.querySelector(
  "#random-board-selection button"
) as HTMLButtonElement;
randomBoardButton.addEventListener("click", (e) => {
  player.gameboard = generateRandomBoard();
  gameController.renderPlayerBoard();
});
