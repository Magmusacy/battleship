import Gameboard from "./gameboard";
import { PlayerType } from "./playertype";

export default class Player {
  private _type: PlayerType;
  private _gameboard: Gameboard;

  // For now the gameboard has fixed size
  constructor(type: PlayerType, gameboard: Gameboard = new Gameboard(10)) {
    this._type = type;
    this._gameboard = gameboard;
  }

  get type(): PlayerType {
    return this._type;
  }

  get gameboard(): Gameboard {
    return this._gameboard;
  }

  set gameboard(gameboard: Gameboard) {
    this._gameboard = gameboard;
  }
}
