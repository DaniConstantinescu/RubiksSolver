import * as THREE from "three";
import { CUBE_CONFIG } from "./cube.config";

export interface CubiePosition {
  x: number;
  y: number;
  z: number;
}

// Ordinea materialelor pentru THREE.BoxGeometry:
// +X, -X, +Y, -Y, +Z, -Z
export const MATERIAL_INDEX = {
  R: 0,
  L: 1,
  U: 2,
  D: 3,
  F: 4,
  B: 5,
} as const;

export class Cubie {
  public readonly id: string;
  public readonly initialPosition: CubiePosition;
  public position: CubiePosition;

  public readonly mesh: THREE.Mesh;
  public readonly materials: THREE.MeshStandardMaterial[];

  constructor(position: CubiePosition) {
    this.initialPosition = { ...position };
    this.position = { ...position };

    this.id = `cubie_${position.x}_${position.y}_${position.z}`;

    const geometry = new THREE.BoxGeometry(
      CUBE_CONFIG.cubieSize,
      CUBE_CONFIG.cubieSize,
      CUBE_CONFIG.cubieSize,
    );

    this.materials = this.createMaterials();

    this.mesh = new THREE.Mesh(geometry, this.materials);

    this.mesh.position.set(
      position.x * CUBE_CONFIG.spacing,
      position.y * CUBE_CONFIG.spacing,
      position.z * CUBE_CONFIG.spacing,
    );

    this.mesh.userData.cubieId = this.id;
  }

  private createMaterials(): THREE.MeshStandardMaterial[] {
    return Array.from(
      { length: 6 },
      () =>
        new THREE.MeshStandardMaterial({
          color: CUBE_CONFIG.colors.inner,
          roughness: 0.7,
          metalness: 0,
        }),
    );
  }

  public setMaterialColor(index: number, color: number): void {
    this.materials[index].color.setHex(color);
  }

  public resetMaterials(): void {
    for (const material of this.materials) {
      material.color.setHex(CUBE_CONFIG.colors.inner);
    }
  }

  public dispose(): void {
    this.mesh.geometry.dispose();

    this.materials.forEach((material) => material.dispose());
  }
}
