import type { CubeColor, CubeState, FaceName, FaceState } from "./types";

export const FACE_COLORS: Record<FaceName, CubeColor> = {
  U: "WHITE",
  D: "YELLOW",
  F: "GREEN",
  B: "BLUE",
  L: "ORANGE",
  R: "RED",
};

function createFace(color: CubeColor): FaceState {
  return Array.from({ length: 3 }, () =>
    Array.from({ length: 3 }, () => color),
  );
}

export function createSolvedCube(): CubeState {
  return {
    U: createFace(FACE_COLORS.U),
    D: createFace(FACE_COLORS.D),
    F: createFace(FACE_COLORS.F),
    B: createFace(FACE_COLORS.B),
    L: createFace(FACE_COLORS.L),
    R: createFace(FACE_COLORS.R),
  };
}
