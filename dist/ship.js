"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const orientation_1 = require("./orientation");
class Ship {
    constructor(length, orientation = orientation_1.Orientation.Horizontal) {
        this._hits = 0;
        if (length <= 0)
            throw new Error("Ship length must be greater than 0");
        this._length = length;
        this._orientation = orientation;
    }
    hit() {
        if (this._hits === this._length)
            return;
        this._hits++;
    }
    get hits() {
        return this._hits;
    }
    isSunk() {
        return this._hits === this._length;
    }
    get length() {
        return this._length;
    }
    rotate() {
        this._orientation =
            this._orientation === orientation_1.Orientation.Horizontal
                ? orientation_1.Orientation.Vertical
                : orientation_1.Orientation.Horizontal;
    }
    get orientation() {
        return this._orientation;
    }
}
exports.default = Ship;
