import { createSolvedCube } from "../domain/CubeState";

import type { CubeState, FaceName } from "../domain/types";

import { applyMove, type Move } from "./MoveEngine";

const FACES: FaceName[] = ["U", "D", "L", "R", "F", "B"];

const SUFFIXES = ["", "'", "2"] as const;

/**
 * Generează o mutare aleatorie.
 */
function randomMove(previousFace?: FaceName): Move {
  let face: FaceName;

  do {
    face = FACES[Math.floor(Math.random() * FACES.length)];
  } while (face === previousFace);

  const suffix = SUFFIXES[Math.floor(Math.random() * SUFFIXES.length)];

  return `${face}${suffix}` as Move;
}

/**
 * Generează o secvență de mutări random.
 *
 * Nu generează două mutări consecutive pe aceeași față.
 */
export function generateScramble(numberOfMoves = 25): Move[] {
  if (!Number.isInteger(numberOfMoves) || numberOfMoves < 0) {
    throw new Error("numberOfMoves must be a non-negative integer");
  }

  const moves: Move[] = [];

  for (let i = 0; i < numberOfMoves; i++) {
    const previousFace = moves.length
      ? (moves[moves.length - 1][0] as FaceName)
      : undefined;

    moves.push(randomMove(previousFace));
  }

  return moves;
}

/**
 * Aplică mutări random asupra unei stări existente.
 */
export function scrambleCube(state: CubeState, numberOfMoves = 25): CubeState {
  const moves = generateScramble(numberOfMoves);

  return moves.reduce(
    (currentState, move) => applyMove(currentState, move),
    state,
  );
}

/**
 * Creează un cub rezolvat și îl scramblează.
 */
export function createScrambledCube(numberOfMoves = 25): CubeState {
  const solvedState = createSolvedCube();

  return scrambleCube(solvedState, numberOfMoves);
}
