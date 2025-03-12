import { Orientation } from "../src/orientation";
import Ship from "./../src/ship";

test("ship has correct length", () => {
  const newShip = new Ship(4);
  expect(newShip.length).toBe(4);
});

test("isSunk returns false when it is not sunk", () => {
  const newShip = new Ship(1);
  expect(newShip.isSunk()).toBeFalsy();
});

test("isSunk returns true when it is sunk", () => {
  const newShip = new Ship(1);
  newShip.hit();
  expect(newShip.isSunk()).toBeTruthy();
});

test("hit increases hit count", () => {
  const newShip = new Ship(2);
  newShip.hit();
  expect(newShip.hits).toBe(1);
  newShip.hit();
  expect(newShip.hits).toBe(2);
});

test("default orientation is horizontal", () => {
  const newShip = new Ship(2);
  expect(newShip.orientation).toBe(Orientation.Horizontal);
});

test("correctly initializes ship with correct orientation", () => {
  const newShip = new Ship(2, Orientation.Horizontal);
  expect(newShip.orientation).toBe("horizontal");

  const newShip2 = new Ship(2, Orientation.Vertical);
  expect(newShip2.orientation).toBe(Orientation.Vertical);
});

test("changing orientation works correctly", () => {
  const newShip = new Ship(2);
  newShip.rotate();
  expect(newShip.orientation).toBe(Orientation.Vertical);
  newShip.rotate();
  expect(newShip.orientation).toBe(Orientation.Horizontal);
});

test("creating a new ship with a length of 0 or less throws an error", () => {
  expect(() => new Ship(0)).toThrow();
  expect(() => new Ship(-1)).toThrow();
});
