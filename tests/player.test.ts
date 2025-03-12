import { PlayerType } from "../src/playertype";
import Player from "./../src/player";

test("Player can either be human or computer", () => {
  const humanPlayer = new Player(PlayerType.Human);
  expect(humanPlayer.type).toBe(PlayerType.Human);

  const computerPlayer = new Player(PlayerType.Computer);
  expect(computerPlayer.type).toBe(PlayerType.Computer);
});

test("Each player has their own gameboard", () => {
  const humanPlayer = new Player(PlayerType.Human);
  expect(humanPlayer.gameboard).toBeDefined();

  const computerPlayer = new Player(PlayerType.Computer);
  expect(computerPlayer.gameboard).toBeDefined();

  expect(computerPlayer.gameboard).not.toBe(humanPlayer.gameboard);
});
