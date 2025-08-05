"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const orientation_1 = require("./orientation");
const point_1 = __importDefault(require("./point"));
const ship_1 = __importDefault(require("./ship"));
class Gameboard {
    constructor(size) {
        this._ships = new Map();
        this._hits = new Map();
        this._upperLeft = new point_1.default(0, 0);
        if (size <= 0)
            throw new Error("Gameboard size must be greater than 0");
        this._size = size;
        this._lowerRight = new point_1.default(this._size - 1, this._size - 1);
    }
    get size() {
        return this._size;
    }
    // Refactor in the future, this probably could just accept a Point object
    placeShip(x, y, length, orientation) {
        const newShip = new ship_1.default(length, orientation);
        const points = [];
        for (let i = 0; i < length; i++) {
            if (orientation === orientation_1.Orientation.Horizontal) {
                points.push(new point_1.default(x + i, y));
            }
            else {
                points.push(new point_1.default(x, y + i));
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
    hasShip(x, y) {
        const point = new point_1.default(x, y);
        return this.hasShipAtPoint(point);
    }
    shipAt(point) {
        return this._ships.get(point.toString());
    }
    hasHit(point) {
        var _a;
        return (_a = this._hits.get(point.toString())) !== null && _a !== void 0 ? _a : false;
    }
    receiveAttack(point) {
        if (!this.withinGameboard(point))
            throw new Error("Point is outside of gameboard");
        else if (this.hasShipAtPoint(point)) {
            const ship = this._ships.get(point.toString());
            ship.hit();
        }
        this._hits.set(point.toString(), true);
    }
    allShipsSunk() {
        for (const ship of this._ships.values()) {
            if (!ship.isSunk())
                return false;
        }
        return true;
    }
    adjactentToOtherShip(point) {
        for (let x = point.x - 1; x <= point.x + 1; x++) {
            for (let y = point.y - 1; y <= point.y + 1; y++) {
                if (this.hasShipAtPoint(new point_1.default(x, y)) &&
                    x != point.x &&
                    y != point.y)
                    return true;
            }
        }
    }
    withinGameboard(point) {
        return point.follows(this._upperLeft) && this._lowerRight.follows(point);
    }
    hasShipAtPoint(point) {
        return this._ships.has(point.toString());
    }
}
exports.default = Gameboard;
