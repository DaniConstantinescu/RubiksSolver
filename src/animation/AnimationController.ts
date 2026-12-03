import * as THREE from "three";

import type { Move } from "../engine/MoveEngine";
import type { FaceName } from "../domain/types";

import { RubikCube } from "../cube/RubikCube";

type Axis = "x" | "y" | "z";

const defaultAnimationDuration = 300;

interface MoveDefinition {
  axis: Axis;
  layer: number;
  face: FaceName;
}

const MOVE_DEFINITIONS: Record<FaceName, MoveDefinition> = {
  R: { axis: "x", layer: 1, face: "R" },
  L: { axis: "x", layer: -1, face: "L" },
  U: { axis: "y", layer: 1, face: "U" },
  D: { axis: "y", layer: -1, face: "D" },
  F: { axis: "z", layer: 1, face: "F" },
  B: { axis: "z", layer: -1, face: "B" },
};

export class AnimationController {
  private readonly duration: number;

  constructor(
    private readonly cube: RubikCube,
    duration = defaultAnimationDuration,
  ) {
    this.duration = duration;
  }

  /**
   * Animează o mutare a cubului.
   */
  public async animateMove(move: Move): Promise<void> {
    const face = move[0] as FaceName;
    const suffix = move.slice(1);

    const definition = MOVE_DEFINITIONS[face];

    const axis = new THREE.Vector3(
      definition.axis === "x" ? 1 : 0,
      definition.axis === "y" ? 1 : 0,
      definition.axis === "z" ? 1 : 0,
    );

    // Fețele negative au normala opusă axei pozitive.
    const direction = definition.layer;

    // Sens orar = -90° în jurul normalei exterioare.
    let angle = (-direction * Math.PI) / 2;

    if (suffix === "'") {
      angle *= -1;
    } else if (suffix === "2") {
      angle = -direction * Math.PI;
    }

    const cubies = this.cube.getCubiesByLayer(
      definition.axis,
      definition.layer,
    );

    const pivot = new THREE.Group();
    pivot.name = `pivot_${move}`;

    this.cube.group.add(pivot);

    // Mutăm cubiile în pivot, păstrând transformările lor.
    for (const cubie of cubies) {
      pivot.attach(cubie.mesh);
    }

    await this.animateRotation(pivot, axis, angle);

    // Aplicăm transformarea finală cubiilor și le scoatem
    // din pivot, păstrând poziția și orientarea globală.
    pivot.updateMatrixWorld(true);

    for (const cubie of cubies) {
      this.cube.group.attach(cubie.mesh);

      this.snapCubie(cubie);
    }

    this.cube.group.remove(pivot);
  }

  /**
   * Animează rotația pivotului folosind requestAnimationFrame.
   */
  private animateRotation(
    pivot: THREE.Group,
    axis: THREE.Vector3,
    angle: number,
  ): Promise<void> {
    return new Promise((resolve) => {
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / this.duration, 1);

        // Ease in-out cubic.
        const easedProgress =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        const currentAngle = angle * easedProgress;

        pivot.rotation.set(0, 0, 0);
        pivot.rotateOnAxis(axis, currentAngle);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          resolve();
        }
      };

      requestAnimationFrame(animate);
    });
  }

  /**
   * Corectează micile erori floating point și actualizează
   * coordonatele logice ale cubulețului.
   */
  private snapCubie(cubie: {
    position: { x: number; y: number; z: number };
    mesh: THREE.Mesh;
  }): void {
    const mesh = cubie.mesh;

    mesh.position.set(
      Math.round(mesh.position.x),
      Math.round(mesh.position.y),
      Math.round(mesh.position.z),
    );

    // Toate rotațiile unui cub Rubik sunt multipli de 90°.
    const euler = new THREE.Euler().setFromQuaternion(mesh.quaternion, "XYZ");

    const quarterTurn = Math.PI / 2;

    euler.x = Math.round(euler.x / quarterTurn) * quarterTurn;
    euler.y = Math.round(euler.y / quarterTurn) * quarterTurn;
    euler.z = Math.round(euler.z / quarterTurn) * quarterTurn;

    mesh.quaternion.setFromEuler(euler);

    cubie.position = {
      x: Math.round(mesh.position.x),
      y: Math.round(mesh.position.y),
      z: Math.round(mesh.position.z),
    };
  }
}
