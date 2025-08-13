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

export class SmartAIStrategy implements AIStrategy {
  private lastHit: Point | null = null;
  private targetMode: boolean = false;
  private targetQueue: Point[] = [];

  getAttackPoint(targetGameboard: Gameboard): Point {
    // If we have a target queue, continue targeting
    if (this.targetQueue.length > 0) {
      const nextTarget = this.targetQueue.shift()!;
      if (!targetGameboard.hasHit(nextTarget)) {
        return nextTarget;
      }
    }

    // Check if we should enter target mode based on recent hits
    this.updateTargetMode(targetGameboard);

    if (this.targetMode && this.lastHit) {
      // Generate targets around the last hit
      const targets = this.generateTargets(this.lastHit, targetGameboard);
      if (targets.length > 0) {
        this.targetQueue.push(...targets);
        const nextTarget = this.targetQueue.shift()!;
        return nextTarget;
      }
    }

    // Hunt mode - use parity targeting for better coverage
    return this.getHuntTarget(targetGameboard);
  }

  private updateTargetMode(targetGameboard: Gameboard): void {
    // Look for recent hits that might indicate a ship
    let recentHits: Point[] = [];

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
        if (targetGameboard.hasHit(point) && targetGameboard.hasShip(point)) {
          recentHits.push(point);
        }
      }
    }

    // If we have hits on ships, enter target mode
    if (recentHits.length > 0) {
      this.targetMode = true;
      // Find the most recent hit (closest to the end of the array)
      this.lastHit = recentHits[recentHits.length - 1];
    } else {
      this.targetMode = false;
      this.lastHit = null;
    }
  }

  private generateTargets(
    hitPoint: Point,
    targetGameboard: Gameboard
  ): Point[] {
    const targets: Point[] = [];
    const directions = [
      { x: 1, y: 0 }, // right
      { x: -1, y: 0 }, // left
      { x: 0, y: 1 }, // down
      { x: 0, y: -1 }, // up
    ];

    for (const dir of directions) {
      const newPoint = new Point(hitPoint.x + dir.x, hitPoint.y + dir.y);

      // Check if point is within bounds and hasn't been hit
      if (this.isValidTarget(newPoint, targetGameboard)) {
        targets.push(newPoint);
      }
    }

    // Shuffle targets to add some randomness
    return this.shuffleArray(targets);
  }

  private isValidTarget(point: Point, targetGameboard: Gameboard): boolean {
    // Check if point is within gameboard bounds
    if (
      point.x < targetGameboard.lowerLeft.x ||
      point.x > targetGameboard.upperRight.x ||
      point.y < targetGameboard.lowerLeft.y ||
      point.y > targetGameboard.upperRight.y
    ) {
      return false;
    }

    // Check if point hasn't been hit yet
    return !targetGameboard.hasHit(point);
  }

  private getHuntTarget(targetGameboard: Gameboard): Point {
    const size = targetGameboard.size;
    const candidates: Point[] = [];

    // Use parity targeting - only target every other cell for better coverage
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        // Only target cells with even sum of coordinates for better distribution
        if ((x + y) % 2 === 0) {
          const point = new Point(x, y);
          if (!targetGameboard.hasHit(point)) {
            candidates.push(point);
          }
        }
      }
    }

    // If no parity targets available, fall back to any available cell
    if (candidates.length === 0) {
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const point = new Point(x, y);
          if (!targetGameboard.hasHit(point)) {
            candidates.push(point);
          }
        }
      }
    }

    // Return a random candidate
    const randomIndex = Math.floor(Math.random() * candidates.length);
    return candidates[randomIndex];
  }

  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
}
