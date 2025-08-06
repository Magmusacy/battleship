import Gameboard from "./gameboard";
import Point from "./point";

function generateAlphabet(length: number) {
  let alphabet = "";
  for (let i = "A".charCodeAt(0); i < "A".charCodeAt(0) + length; i++) {
    alphabet += String.fromCharCode(i);
  }

  return alphabet;
}

function isSideLabel(x: number, y: number): boolean {
  return (x === 0 && y === 0) || x === 0 || y === 0;
}

function getSideLabel(x: number, y: number, alphabet: string): string {
  const labelClass = "flex items-center justify-center";

  if (x === 0 && y === 0) {
    return `<div class="${labelClass}"></div>`;
  } else if (x === 0) {
    return `
      <div class="${labelClass}">
        ${y}
      </div>
    `;
  } else if (y === 0) {
    return `
      <div class="${labelClass}">
        ${alphabet[x - 1]}
      </div>
    `;
  }
  return "";
}

export function renderBoard(gameboard: Gameboard, hideShips: boolean = false) {
  const lowerLeft = gameboard.lowerLeft;
  const upperRight = gameboard.upperRight;
  const width = upperRight.x - lowerLeft.x + 1;
  const height = upperRight.y - lowerLeft.y + 1;

  let alphabet = generateAlphabet(height);
  let boardCells = "";

  for (let y = 0; y <= height; y++) {
    for (let x = 0; x <= width; x++) {
      if (isSideLabel(x, y)) {
        boardCells += getSideLabel(x, y, alphabet);
      } else {
        let cellClasses =
          "w-8 h-8 border border-slate-600 cursor-pointer transition-colors hover:bg-blue-700 bg-blue-800 flex items-center justify-center";
        const point = new Point(x - 1, y - 1);
        let content = "";

        if (gameboard.hasHit(point)) {
          if (gameboard.hasShip(point)) {
            cellClasses += " bg-red-200";
            content = "💥";
          } else {
            content = "❌";
          }
        } else {
          if (gameboard.hasShip(point) && !hideShips) {
            cellClasses += " bg-blue-200";
          }
        }

        boardCells += `
          <div class="${cellClasses}"
            data-x="${x - 1}"
            data-y="${y - 1}"
            data-board-id="${gameboard.id}"
          >
            ${content}
          </div>
        `;
      }
    }
  }

  return `
    <div class="grid [grid-template-columns:repeat(11,2rem)] [grid-template-rows:repeat(11,2rem)] text-center ">
      ${boardCells}
    </div>
  `;
}
