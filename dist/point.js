"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Point {
    constructor(x, y) {
        this._x = x;
        this._y = y;
    }
    get x() {
        return this._x;
    }
    get y() {
        return this._y;
    }
    follows(other) {
        return this._x >= other.x && this._y >= other.y;
    }
    toString() {
        return `(${this._x}, ${this._y})`;
    }
}
exports.default = Point;
