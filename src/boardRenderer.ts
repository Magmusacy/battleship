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
  const labelClass =
    "flex items-center justify-center font-bold text-slate-700 select-none";

  if (x === 0 && y === 0) {
    return `<div class="${labelClass}"></div>`;
  } else if (x === 0) {
    return `
      <div class="${labelClass} text-lg">
        ${y}
      </div>
    `;
  } else if (y === 0) {
    return `
      <div class="${labelClass} text-lg">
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
        const point = new Point(x - 1, y - 1);
        let cellClasses =
          "w-8 h-8 cursor-pointer transition-all duration-200 flex items-center justify-center text-base font-semibold rounded-none border select-none";
        let content = "";
        let hoverEffect = "";

        if (gameboard.hasHit(point)) {
          if (gameboard.hasShip(point)) {
            // Hit ship - explosion effect
            cellClasses += " bg-red-500 border-red-600";
            content = "💥";
            hoverEffect = "hover:scale-110 hover:bg-red-400";
          } else {
            // Miss - water splash effect
            cellClasses += " bg-slate-400 border-slate-500";
            content = "💧";
            hoverEffect = "hover:scale-110 hover:bg-slate-300";
          }
        } else {
          if (gameboard.hasShip(point) && !hideShips) {
            // Visible ship - metallic effect
            cellClasses += " bg-emerald-500 border-emerald-600";
            content = "🚢";
            hoverEffect = "hover:scale-110 hover:bg-emerald-400";
          } else {
            // Empty water - ocean effect
            cellClasses += " bg-blue-500 border-blue-600";
            hoverEffect = "hover:scale-105 hover:bg-blue-400";
          }
        }

        boardCells += `
          <div class="${cellClasses} ${hoverEffect}"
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
    <div class="p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200">
      <div class="grid [grid-template-columns:repeat(11,2rem)] [grid-template-rows:repeat(11,2rem)] text-center">
        ${boardCells}
      </div>
    </div>
  `;
}
