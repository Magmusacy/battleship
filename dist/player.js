"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const gameboard_1 = __importDefault(require("./gameboard"));
class Player {
    // For now the gameboard has fixed size
    constructor(type) {
        this._type = type;
        this._gameboard = new gameboard_1.default(10);
    }
    get type() {
        return this._type;
    }
    get gameboard() {
        return this._gameboard;
    }
}
exports.default = Player;
