import Gameboard from "./gameboard";
import { Orientation } from "./orientation";
import Point from "./point";
import Ship from "./ship";

export interface ShipConfig {
  length: number;
  count: number;
}

const DEFAULT_SHIPS: ShipConfig[] = [
  { length: 4, count: 1 },
  { length: 3, count: 2 },
  { length: 2, count: 3 },
  { length: 1, count: 4 },
];

export default function generateRandomBoard(size: number = 10) {
  const gameBoard = new Gameboard(size);

  for (const shipConfig of DEFAULT_SHIPS) {
    for (let i = 0; i < shipConfig.count; i++) {
      let placed = false;
      let attempts = 0;

      while (!placed && attempts < 1000) {
        const x = Math.floor(Math.random() * size);
        const y = Math.floor(Math.random() * size);
        const orientation =
          Math.random() < 0.5 ? Orientation.Horizontal : Orientation.Vertical;

        const ship = new Ship(shipConfig.length, orientation);

        try {
          gameBoard.placeShip(x, y, shipConfig.length, orientation);
          placed = true;
        } catch (error) {
          // Try again
        }

        attempts++;
      }

      console.log(attempts);
    }
  }

  return gameBoard;
}
