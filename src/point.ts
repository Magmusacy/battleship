export default class Point {
  private _x: number;
  private _y: number;

  constructor(x: number, y: number) {
    this._x = x;
    this._y = y;
  }

  get x(): number {
    return this._x;
  }

  get y(): number {
    return this._y;
  }

  follows(other: Point): boolean {
    return this._x >= other.x && this._y >= other.y;
  }

  toString(): string {
    return `(${this._x}, ${this._y})`;
  }
}
