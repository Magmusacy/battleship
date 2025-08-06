import Gameboard from "../src/gameboard";
import { Orientation } from "../src/orientation";
import Point from "../src/point";

test("correctly places ships that do not collide", () => {
  const gameboard = new Gameboard(7);
  gameboard.placeShip(0, 0, 2, Orientation.Horizontal);
  expect(gameboard.hasShip(new Point(0, 0))).toBeTruthy();
  expect(gameboard.hasShip(new Point(1, 0))).toBeTruthy();

  gameboard.placeShip(2, 2, 2, Orientation.Vertical);
  expect(gameboard.hasShip(new Point(2, 2))).toBeTruthy();
  expect(gameboard.hasShip(new Point(2, 3))).toBeTruthy();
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

test("does not place half of the ship when ship is placed outside of gameboard", () => {
  const gameboard = new Gameboard(5);
  expect(() => gameboard.placeShip(3, 3, 5, Orientation.Vertical)).toThrow();
  expect(gameboard.hasShip(new Point(3, 3))).toBeFalsy();
  expect(gameboard.hasShip(new Point(3, 4))).toBeFalsy();
  expect(gameboard.hasShip(new Point(3, 5))).toBeFalsy();
});

test.only("throws an error when ship is placed adjacent to another ship", () => {
  const gameboard = new Gameboard(10);
  gameboard.placeShip(0, 0, 2, Orientation.Horizontal);
  gameboard.placeShip(3, 2, 2, Orientation.Vertical);
  expect(() => gameboard.placeShip(0, 1, 2, Orientation.Horizontal)).toThrow();
  expect(() => gameboard.placeShip(2, 0, 2, Orientation.Vertical)).toThrow();
  expect(() => gameboard.placeShip(3, 4, 1, Orientation.Vertical)).toThrow();
});

test("getter for ship returns correct ship or undefined", () => {
  const gameboard = new Gameboard(5);
  gameboard.placeShip(0, 0, 2, Orientation.Horizontal);
  expect(gameboard.shipAt(new Point(0, 0))).toBeTruthy();
  expect(gameboard.shipAt(new Point(1, 0))).toBeTruthy();
  expect(gameboard.shipAt(new Point(2, 0))).toBeUndefined();
});

// Probably mocking this would be more appropriate but this is really cheap operation
test("receiveAttack correctly marks a hit", () => {
  const gameboard = new Gameboard(5);
  gameboard.placeShip(0, 0, 2, Orientation.Horizontal);
  const ship = gameboard.shipAt(new Point(0, 0));
  gameboard.receiveAttack(new Point(0, 0));
  expect(ship).toBeDefined();
  expect(ship?.hits).toBe(1);
});

test("receiveAttack throws an error if given point is out of bounds", () => {
  const gameboard = new Gameboard(5);
  expect(() => gameboard.receiveAttack(new Point(5, 5))).toThrow();
  expect(() => gameboard.receiveAttack(new Point(1, 1))).not.toThrow();
});

test("receiveAttack adds a miss/hit to hits map", () => {
  const gameboard = new Gameboard(5);
  gameboard.placeShip(0, 0, 2, Orientation.Horizontal);
  gameboard.receiveAttack(new Point(0, 0));
  gameboard.receiveAttack(new Point(3, 3));
  expect(gameboard.hasHit(new Point(0, 0))).toBeTruthy();
  expect(gameboard.hasHit(new Point(3, 3))).toBeTruthy();
  expect(gameboard.hasHit(new Point(1, 0))).toBeFalsy();
});

test("allShipsSunk returns true if all ships are sunk", () => {
  const gameboard = new Gameboard(5);
  gameboard.placeShip(0, 0, 2, Orientation.Horizontal);
  gameboard.placeShip(2, 2, 2, Orientation.Vertical);
  gameboard.receiveAttack(new Point(0, 0));
  expect(gameboard.allShipsSunk()).toBeFalsy();
  gameboard.receiveAttack(new Point(1, 0));
  expect(gameboard.allShipsSunk()).toBeFalsy();
  gameboard.receiveAttack(new Point(2, 2));
  expect(gameboard.allShipsSunk()).toBeFalsy();
  gameboard.receiveAttack(new Point(2, 3));
  expect(gameboard.allShipsSunk()).toBeTruthy();
});
