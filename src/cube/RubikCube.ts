import * as THREE from "three";

import { Cubie, MATERIAL_INDEX } from "./Cubie";
import { CUBE_CONFIG } from "./cube.config";

import { createSolvedCube } from "../domain/CubeState";

import type { CubeColor, CubeState, FaceName } from "../domain/types";

const COLOR_HEX: Record<CubeColor, number> = {
  WHITE: CUBE_CONFIG.colors.U,
  YELLOW: CUBE_CONFIG.colors.D,
  GREEN: CUBE_CONFIG.colors.F,
  BLUE: CUBE_CONFIG.colors.B,
  ORANGE: CUBE_CONFIG.colors.L,
  RED: CUBE_CONFIG.colors.R,
};

export class RubikCube {
  public readonly group: THREE.Group;

  private cubies: Map<string, Cubie> = new Map();
  private state: CubeState;

  constructor() {
    this.group = new THREE.Group();
    this.group.name = "RubikCube";

    this.state = createSolvedCube();

    this.createCubies();
    this.syncVisuals();
  }

  private createCubies(): void {
    const offset = Math.floor(CUBE_CONFIG.size / 2);

    for (let x = -offset; x <= offset; x++) {
      for (let y = -offset; y <= offset; y++) {
        for (let z = -offset; z <= offset; z++) {
          const cubie = new Cubie({ x, y, z });

          this.cubies.set(cubie.id, cubie);
          this.group.add(cubie.mesh);
        }
      }
    }
  }

  public getCubies(): Cubie[] {
    return Array.from(this.cubies.values());
  }

  public getCubie(id: string): Cubie | undefined {
    return this.cubies.get(id);
  }

  public getCubiesByLayer(axis: "x" | "y" | "z", coordinate: number): Cubie[] {
    return this.getCubies().filter(
      (cubie) => cubie.position[axis] === coordinate,
    );
  }

  public getState(): CubeState {
    return this.state;
  }

  public setState(state: CubeState): void {
    this.state = state;
    this.syncVisuals();
  }

  /**
   * Citește culoarea din matricea unei fețe,
   * folosind coordonatele cubiei.
   */
  private getFaceColor(
    face: FaceName,
    x: number,
    y: number,
    z: number,
  ): CubeColor {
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

    return this.state[face][row][col];
  }

  /**
   * Actualizează materialele tuturor cubiilor
   * pornind de la CubeState.
   */
  private syncVisuals(): void {
    for (const cubie of this.getCubies()) {
      const { x, y, z } = cubie.position;

      // Resetăm toate fețele la culoarea interioară.
      cubie.resetMaterials();

      // +X = R
      if (x === 1) {
        const color = this.getFaceColor("R", x, y, z);
        cubie.setMaterialColor(MATERIAL_INDEX.R, COLOR_HEX[color]);
      }

      // -X = L
      if (x === -1) {
        const color = this.getFaceColor("L", x, y, z);
        cubie.setMaterialColor(MATERIAL_INDEX.L, COLOR_HEX[color]);
      }

      // +Y = U
      if (y === 1) {
        const color = this.getFaceColor("U", x, y, z);
        cubie.setMaterialColor(MATERIAL_INDEX.U, COLOR_HEX[color]);
      }

      // -Y = D
      if (y === -1) {
        const color = this.getFaceColor("D", x, y, z);
        cubie.setMaterialColor(MATERIAL_INDEX.D, COLOR_HEX[color]);
      }

      // +Z = F
      if (z === 1) {
        const color = this.getFaceColor("F", x, y, z);
        cubie.setMaterialColor(MATERIAL_INDEX.F, COLOR_HEX[color]);
      }

      // -Z = B
      if (z === -1) {
        const color = this.getFaceColor("B", x, y, z);
        cubie.setMaterialColor(MATERIAL_INDEX.B, COLOR_HEX[color]);
      }
    }
  }

  public dispose(): void {
    this.getCubies().forEach((cubie) => cubie.dispose());

    this.cubies.clear();
    this.group.clear();
  }
}
