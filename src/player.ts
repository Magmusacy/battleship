import Gameboard from "./gameboard";
import { PlayerType } from "./playertype";

export default class Player {
  private _type: PlayerType;
  private _gameboard: Gameboard;

  // For now the gameboard has fixed size
  constructor(type: PlayerType) {
    this._type = type;
    this._gameboard = new Gameboard(10);
  }

  get type(): PlayerType {
    return this._type;
  }

  get gameboard(): Gameboard {
    return this._gameboard;
  }
}
