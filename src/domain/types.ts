export type FaceName = "U" | "D" | "L" | "R" | "F" | "B";

export type CubeColor =
  | "WHITE"
  | "YELLOW"
  | "GREEN"
  | "BLUE"
  | "ORANGE"
  | "RED";

export type FaceState = CubeColor[][];

export type CubeState = Record<FaceName, FaceState>;
