import { CubeState } from "./types";

export const testStartState: CubeState = {
  U: [
    ["ORANGE", "GREEN", "RED"],
    ["ORANGE", "WHITE", "BLUE"],
    ["WHITE", "GREEN", "RED"],
  ],
  D: [
    ["GREEN", "ORANGE", "BLUE"],
    ["BLUE", "YELLOW", "YELLOW"],
    ["GREEN", "RED", "BLUE"],
  ],
  L: [
    ["YELLOW", "WHITE", "ORANGE"],
    ["RED", "ORANGE", "BLUE"],
    ["ORANGE", "WHITE", "RED"],
  ],
  R: [
    ["WHITE", "ORANGE", "WHITE"],
    ["GREEN", "RED", "WHITE"],
    ["RED", "RED", "WHITE"],
  ],
  F: [
    ["GREEN", "ORANGE", "BLUE"],
    ["YELLOW", "GREEN", "WHITE"],
    ["YELLOW", "YELLOW", "YELLOW"],
  ],
  B: [
    ["GREEN", "YELLOW", "BLUE"],
    ["RED", "BLUE", "BLUE"],
    ["ORANGE", "GREEN", "YELLOW"],
  ],
} as const;
