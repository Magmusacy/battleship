import { Orientation } from "./orientation";

export default class Ship {
  private _length: number;
  private _hits: number = 0;
  private _orientation: Orientation;

  constructor(
    length: number,
    orientation: Orientation = Orientation.Horizontal
  ) {
    if (length <= 0) throw new Error("Ship length must be greater than 0");
    this._length = length;
    this._orientation = orientation;
  }

  hit(): void {
    if (this._hits === this._length) return;
    this._hits++;
  }

  get hits(): number {
    return this._hits;
  }

  isSunk(): boolean {
    return this._hits === this._length;
  }

  get length(): number {
    return this._length;
  }

  rotate(): void {
    this._orientation =
      this._orientation === Orientation.Horizontal
        ? Orientation.Vertical
        : Orientation.Horizontal;
  }

  get orientation(): string {
    return this._orientation;
  }
}
