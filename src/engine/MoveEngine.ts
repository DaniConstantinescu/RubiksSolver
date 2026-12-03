import type { CubeColor, CubeState, FaceName } from "../domain/types";

export type Move = `${FaceName}${"" | "'" | "2"}`;

type Vector3 = {
  x: number;
  y: number;
  z: number;
};

type Sticker = {
  position: Vector3;
  normal: Vector3;
  color: CubeColor;
};

const FACES: FaceName[] = ["U", "D", "L", "R", "F", "B"];

const FACE_NORMALS: Record<FaceName, Vector3> = {
  U: { x: 0, y: 1, z: 0 },
  D: { x: 0, y: -1, z: 0 },
  L: { x: -1, y: 0, z: 0 },
  R: { x: 1, y: 0, z: 0 },
  F: { x: 0, y: 0, z: 1 },
  B: { x: 0, y: 0, z: -1 },
};

/**
 * Transformă coordonatele unei celule din matrice
 * în poziția cubulețului și normala stickerului.
 *
 * Convenția este:
 * rândul 0 = sus
 * coloana 0 = stânga
 */
function faceCellToSticker(
  face: FaceName,
  row: number,
  col: number,
  color: CubeColor,
): Sticker {
  let position: Vector3;

  switch (face) {
    case "F":
      position = {
        x: col - 1,
        y: 1 - row,
        z: 1,
      };
      break;

    case "B":
      position = {
        x: 1 - col,
        y: 1 - row,
        z: -1,
      };
      break;

    case "R":
      position = {
        x: 1,
        y: 1 - row,
        z: 1 - col,
      };
      break;

    case "L":
      position = {
        x: -1,
        y: 1 - row,
        z: col - 1,
      };
      break;

    case "U":
      position = {
        x: col - 1,
        y: 1,
        z: row - 1,
      };
      break;

    case "D":
      position = {
        x: col - 1,
        y: -1,
        z: 1 - row,
      };
      break;
  }

  return {
    position,
    normal: { ...FACE_NORMALS[face] },
    color,
  };
}

/**
 * Identifică fața pe baza direcției stickerului.
 */
function normalToFace(normal: Vector3): FaceName {
  if (normal.x === 1) return "R";
  if (normal.x === -1) return "L";
  if (normal.y === 1) return "U";
  if (normal.y === -1) return "D";
  if (normal.z === 1) return "F";
  if (normal.z === -1) return "B";

  throw new Error("Invalid sticker normal");
}

/**
 * Transformă poziția și normala într-o celulă
 * din matricea feței corespunzătoare.
 */
function stickerToFaceCell(sticker: Sticker): {
  face: FaceName;
  row: number;
  col: number;
} {
  const { x, y, z } = sticker.position;
  const face = normalToFace(sticker.normal);

  let row: number;
  let col: number;

  switch (face) {
    case "F":
      row = 1 - y;
      col = x + 1;
      break;

    case "B":
      row = 1 - y;
      col = 1 - x;
      break;

    case "R":
      row = 1 - y;
      col = 1 - z;
      break;

    case "L":
      row = 1 - y;
      col = z + 1;
      break;

    case "U":
      row = z + 1;
      col = x + 1;
      break;

    case "D":
      row = 1 - z;
      col = x + 1;
      break;
  }

  return { face, row, col };
}

/**
 * Rotație de 90° în sens trigonometric
 * în jurul unei axe orientate.
 *
 * Vectorii sunt întregi, deci nu avem
 * erori de precizie floating point.
 */
function rotateVector90(vector: Vector3, axis: Vector3): Vector3 {
  const dot = axis.x * vector.x + axis.y * vector.y + axis.z * vector.z;

  const cross = {
    x: axis.y * vector.z - axis.z * vector.y,
    y: axis.z * vector.x - axis.x * vector.z,
    z: axis.x * vector.y - axis.y * vector.x,
  };

  return {
    x: cross.x + axis.x * dot,
    y: cross.y + axis.y * dot,
    z: cross.z + axis.z * dot,
  };
}

/**
 * Aplică o mutare asupra poziției și normalei
 * unui sticker, dacă acesta aparține stratului rotit.
 */
function rotateSticker(
  sticker: Sticker,
  axis: Vector3,
  quarterTurns: number,
): Sticker {
  let position = { ...sticker.position };
  let normal = { ...sticker.normal };

  for (let i = 0; i < quarterTurns; i++) {
    position = rotateVector90(position, axis);
    normal = rotateVector90(normal, axis);
  }

  return {
    position,
    normal,
    color: sticker.color,
  };
}

/**
 * Creează o stare goală în care vom scrie
 * cele 54 de stickere la noile poziții.
 */
function createEmptyState(): CubeState {
  const emptyFace = () =>
    Array.from({ length: 3 }, () =>
      Array.from({ length: 3 }, () => null as unknown as CubeColor),
    );

  return {
    U: emptyFace(),
    D: emptyFace(),
    L: emptyFace(),
    R: emptyFace(),
    F: emptyFace(),
    B: emptyFace(),
  };
}

/**
 * Aplică o mutare și întoarce o stare nouă.
 *
 * Sensurile:
 * F  = clockwise
 * F' = counter-clockwise
 * F2 = 180 degrees
 */
export function applyMove(state: CubeState, move: Move): CubeState {
  const face = move[0] as FaceName;
  const suffix = move.slice(1);

  const axis = FACE_NORMALS[face];

  // Pozitiv = antiorar, privit din exterior.
  // O mutare standard este orară, deci 3 x 90° pozitiv.
  const quarterTurns = suffix === "'" ? 1 : suffix === "2" ? 2 : 3;

  const nextState = createEmptyState();

  for (const currentFace of FACES) {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const color = state[currentFace][row][col];

        let sticker = faceCellToSticker(currentFace, row, col, color);

        const { position } = sticker;

        // Un sticker se rotește dacă se află pe un cubuleț
        // din stratul selectat.
        const belongsToLayer =
          position.x * axis.x + position.y * axis.y + position.z * axis.z === 1;

        if (belongsToLayer) {
          sticker = rotateSticker(sticker, axis, quarterTurns);
        }

        const destination = stickerToFaceCell(sticker);

        nextState[destination.face][destination.row][destination.col] =
          sticker.color;
      }
    }
  }

  return nextState;
}

/**
 * Aplică mai multe mutări în ordine.
 */
export function applyMoves(state: CubeState, moves: Move[]): CubeState {
  return moves.reduce(
    (currentState, move) => applyMove(currentState, move),
    state,
  );
}
