import { Orientation } from "./orientation";
import Point from "./point";
import Ship from "./ship";

export default class Gameboard {
  private _size: number;
  private _ships: Map<string, Ship> = new Map();
  private _hits: Set<string> = new Set();
  private _lowerLeft: Point = new Point(0, 0);
  private _upperRight: Point;
  readonly id: string;

  constructor(size: number) {
    if (size <= 0) throw new Error("Gameboard size must be greater than 0");
    this._size = size;
    this._upperRight = new Point(this._size - 1, this._size - 1);
    this.id = crypto.randomUUID();
  }

  get size(): number {
    return this._size;
  }

  get upperRight(): Point {
    return this._upperRight;
  }

  get lowerLeft(): Point {
    return this._lowerLeft;
  }

  get hits(): ReadonlySet<string> {
    return this._hits;
  }

  // Refactor in the future, this probably could just accept a Point object
  placeShip(
    x: number,
    y: number,
    length: number,
    orientation: Orientation
  ): void {
    const newShip = new Ship(length, orientation);
    const points: Point[] = [];
    for (let i = 0; i < length; i++) {
      if (orientation === Orientation.Horizontal) {
        points.push(new Point(x + i, y));
      } else {
        points.push(new Point(x, y + i));
      }
    }

    points.forEach((point) => {
      if (!this.withinGameboard(point))
        throw new Error("Ship is placed outside of gameboard");
      else if (this.hasShipAtPoint(point))
        throw new Error("Ships cannot collide");
      else if (this.adjactentToOtherShip(point))
        throw new Error("Ships cannot be placed adjacent to each other");
    });

    points.forEach((point) => {
      this._ships.set(point.toString(), newShip);
    });
  }

  hasShip(point: Point): boolean {
    return this.hasShipAtPoint(point);
  }

  shipAt(point: Point): Ship | undefined {
    return this._ships.get(point.toString());
  }

  hasHit(point: Point): boolean {
    return this._hits.has(point.toString()) ?? false;
  }

  receiveAttack(point: Point): void {
    if (!this.withinGameboard(point))
      throw new Error("Point is outside of gameboard");
    else if (this.hasShipAtPoint(point)) {
      const ship = this._ships.get(point.toString())!;
      ship.hit();
    }

    this._hits.add(point.toString());
  }

  allShipsSunk(): boolean {
    for (const ship of this._ships.values()) {
      if (!ship.isSunk()) return false;
    }

    return true;
  }

  private adjactentToOtherShip(point: Point) {
    for (let x = point.x - 1; x <= point.x + 1; x++) {
      for (let y = point.y - 1; y <= point.y + 1; y++) {
        if (
          this.hasShipAtPoint(new Point(x, y)) &&
          !(x == point.x && y == point.y)
        )
          return true;
      }
    }
  }

  private withinGameboard(point: Point): boolean {
    return point.follows(this._lowerLeft) && this._upperRight.follows(point);
  }

  private hasShipAtPoint(point: Point): boolean {
    return this._ships.has(point.toString());
  }
}
