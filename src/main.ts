import Player from "./player";
import Gameboard from "./gameboard";
import Ship from "./ship";
import "../src/styles.css";
import { PlayerType } from "./playertype";
import Point from "./point";
import { Orientation } from "./orientation";
import { renderBoard } from "./boardRederer";
import GameController from "./gameController";

const player = new Player(PlayerType.Human);
// pancernik
player.gameboard.placeShip(0, 0, 4, Orientation.Horizontal);
// krążownik
player.gameboard.placeShip(4, 4, 2, Orientation.Horizontal);
player.gameboard.placeShip(8, 8, 2, Orientation.Horizontal);
player.gameboard.placeShip(4, 8, 2, Orientation.Horizontal);
// niszczyciel
player.gameboard.placeShip(2, 2, 3, Orientation.Vertical);
player.gameboard.placeShip(2, 6, 3, Orientation.Vertical);
// łodź podwodna
player.gameboard.placeShip(8, 1, 1, Orientation.Horizontal);
player.gameboard.placeShip(7, 3, 1, Orientation.Horizontal);
player.gameboard.placeShip(8, 5, 1, Orientation.Horizontal);
player.gameboard.placeShip(6, 1, 1, Orientation.Horizontal);
player.gameboard.receiveAttack(new Point(0, 0));
player.gameboard.receiveAttack(new Point(3, 3));
const computer = new Player(PlayerType.Computer);
// pancernik
computer.gameboard.placeShip(0, 0, 4, Orientation.Horizontal);
// krążownik
computer.gameboard.placeShip(4, 4, 2, Orientation.Horizontal);
computer.gameboard.placeShip(8, 8, 2, Orientation.Horizontal);
computer.gameboard.placeShip(4, 8, 2, Orientation.Horizontal);
// niszczyciel
computer.gameboard.placeShip(2, 2, 3, Orientation.Vertical);
computer.gameboard.placeShip(2, 6, 3, Orientation.Vertical);
// łodź podwodna
computer.gameboard.placeShip(8, 1, 1, Orientation.Horizontal);
computer.gameboard.placeShip(7, 3, 1, Orientation.Horizontal);
computer.gameboard.placeShip(8, 5, 1, Orientation.Horizontal);
computer.gameboard.placeShip(6, 1, 1, Orientation.Horizontal);

const gameController = new GameController(player, computer);
