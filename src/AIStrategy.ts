import Gameboard from "./gameboard";
import Point from "./point";

export interface AIStrategy {
  getAttackPoint(targetGameboard: Gameboard): Point;
}

export class RandomAIStrategy implements AIStrategy {
  getAttackPoint(targetGameboard: Gameboard): Point {
    const hits = targetGameboard.hits;

    const allPossibilites: Map<string, Point> = new Map();

    for (
      let y = targetGameboard.lowerLeft.y;
      y <= targetGameboard.upperRight.y;
      y++
    ) {
      for (
        let x = targetGameboard.lowerLeft.x;
        x <= targetGameboard.upperRight.x;
        x++
      ) {
        // Maybe creating just string would be faster but idc
        const point = new Point(x, y);
        if (!hits.has(point.toString())) {
          allPossibilites.set(point.toString(), point);
        }
      }
    }

    const values = Array.from(allPossibilites.values());
    const randomIndex = Math.floor(Math.random() * values.length);
    return values[randomIndex];
  }
}
