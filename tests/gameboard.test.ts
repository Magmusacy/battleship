import Gameboard from "../src/gameboard";
import { Orientation } from "../src/orientation";

test("correctly places ships that do not collide", () => {
  const gameboard = new Gameboard(7);
  gameboard.placeShip(0, 0, 2, Orientation.Horizontal);
  expect(gameboard.hasShip(0, 0)).toBeTruthy();
  expect(gameboard.hasShip(1, 0)).toBeTruthy();

  gameboard.placeShip(2, 2, 2, Orientation.Vertical);
  expect(gameboard.hasShip(2, 2)).toBeTruthy();
  expect(gameboard.hasShip(2, 3)).toBeTruthy();
});

test("correctly initializes gameboard with specified size", () => {
  const gameboard = new Gameboard(10);
  expect(gameboard.size).toBe(10);
});

test("gameboard size has to be greater than 0", () => {
  expect(() => new Gameboard(0)).toThrow();
  expect(() => new Gameboard(-1)).toThrow();
});

test("throws an error when ships collide", () => {
  const gameboard = new Gameboard(5);
  gameboard.placeShip(0, 0, 2, Orientation.Horizontal);
  expect(() => gameboard.placeShip(0, 0, 2, Orientation.Horizontal)).toThrow();
});

test("throws an error when ship is placed outside of gameboard", () => {
  const gameboard = new Gameboard(5);
  expect(() => gameboard.placeShip(5, 5, 2, Orientation.Horizontal)).toThrow();
  expect(() => gameboard.placeShip(5, 5, 2, Orientation.Vertical)).toThrow();
});

test("throws an error when ship is placed adjacent to another ship", () => {
  const gameboard = new Gameboard(5);
  gameboard.placeShip(0, 0, 2, Orientation.Horizontal);
  expect(() => gameboard.placeShip(0, 1, 2, Orientation.Horizontal)).toThrow();
  expect(() => gameboard.placeShip(2, 0, 2, Orientation.Vertical)).toThrow();
});
