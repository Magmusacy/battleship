import Gameboard from "./gameboard";
import Point from "./point";

function getRandomTarget(targetGameboard: Gameboard): Point {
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

export interface AIStrategy {
  getAttackPoint(targetGameboard: Gameboard): Point;
}

export class RandomAIStrategy implements AIStrategy {
  getAttackPoint(targetGameboard: Gameboard): Point {
    return getRandomTarget(targetGameboard);
  }
}

export class SmartAIStrategy implements AIStrategy {
  private targetQueue: Point[] = [];

  getAttackPoint(targetGameboard: Gameboard): Point {
    if (this.targetQueue.length > 0) {
      const nextTarget = this.targetQueue.shift()!;
      if (!targetGameboard.hasHit(nextTarget)) {
        this.handleTarget(targetGameboard, nextTarget);

        return nextTarget;
      }
    }

    const randomTarget = getRandomTarget(targetGameboard);
    this.handleTarget(targetGameboard, randomTarget);
    return randomTarget;
  }

  private handleTarget(targetGameboard: Gameboard, target: Point): void {
    if (targetGameboard.hasShip(target)) {
      this.targetQueue.push(...this.generateTargets(targetGameboard, target));
    }
  }

  private generateTargets(
    targetGameboard: Gameboard,
    attackPoint: Point
  ): Point[] {
    const targets = [];
    const directions = [
      new Point(1, 0),
      new Point(-1, 0),
      new Point(0, 1),
      new Point(0, -1),
    ];

    for (const direction of directions) {
      const target = new Point(
        attackPoint.x + direction.x,
        attackPoint.y + direction.y
      );
      if (this.isValidTarget(target, targetGameboard)) {
        targets.push(target);
      }
    }

    return targets;
  }

  private isValidTarget(point: Point, targetGameboard: Gameboard): boolean {
    if (
      point.x < 0 ||
      point.x >= targetGameboard.size ||
      point.y < 0 ||
      point.y >= targetGameboard.size
    ) {
      return false;
    }

    return !targetGameboard.hasHit(point);
  }
}
