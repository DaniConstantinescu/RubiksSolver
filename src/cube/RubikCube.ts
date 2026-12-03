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

  public resetPhysical(): void {
    for (const cubie of this.getCubies()) {
      cubie.position = { ...cubie.initialPosition };

      cubie.mesh.position.set(
        cubie.initialPosition.x,
        cubie.initialPosition.y,
        cubie.initialPosition.z,
      );

      cubie.mesh.quaternion.identity();
      cubie.mesh.rotation.set(0, 0, 0);
    }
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
    const localNormals = [
      new THREE.Vector3(1, 0, 0), // +X
      new THREE.Vector3(-1, 0, 0), // -X
      new THREE.Vector3(0, 1, 0), // +Y
      new THREE.Vector3(0, -1, 0), // -Y
      new THREE.Vector3(0, 0, 1), // +Z
      new THREE.Vector3(0, 0, -1), // -Z
    ];

    for (const cubie of this.getCubies()) {
      const { x, y, z } = cubie.position;

      cubie.resetMaterials();

      for (let i = 0; i < localNormals.length; i++) {
        // Transformăm normala locală în direcție globală.
        const normal = localNormals[i]
          .clone()
          .applyQuaternion(cubie.mesh.quaternion);

        normal.set(
          Math.round(normal.x),
          Math.round(normal.y),
          Math.round(normal.z),
        );

        const face = this.normalToFace(normal);

        if (!face) continue;

        // Verificăm dacă stickerul este pe suprafața exterioară.
        const isOnSurface = x * normal.x + y * normal.y + z * normal.z === 1;

        if (!isOnSurface) continue;

        const color = this.getFaceColor(face, x, y, z);

        cubie.setMaterialColor(i, COLOR_HEX[color]);
      }
    }
  }

  private normalToFace(normal: THREE.Vector3): FaceName | null {
    if (normal.x === 1) return "R";
    if (normal.x === -1) return "L";
    if (normal.y === 1) return "U";
    if (normal.y === -1) return "D";
    if (normal.z === 1) return "F";
    if (normal.z === -1) return "B";

    return null;
  }

  public dispose(): void {
    this.getCubies().forEach((cubie) => cubie.dispose());

    this.cubies.clear();
    this.group.clear();
  }
}
