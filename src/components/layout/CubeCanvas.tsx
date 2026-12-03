import { useEffect, useRef } from "react";
import * as THREE from "three";

import { CubeActions } from "@/actions/CubeActions";
import { RubikCube } from "@/cube/RubikCube";
import { CubeManager } from "@/manager/CubeManager";
import { SceneManager } from "@/renderer/SceneManager";

/**
 * Hosts the Three.js scene. The scene is created once on mount and
 * disposed on unmount; resizing is handled by SceneManager's ResizeObserver.
 */
export function CubeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sceneManager = new SceneManager(container);
    const cube = new RubikCube();
    const cubeManager = new CubeManager(cube);

    sceneManager.add(cube.group);
    CubeActions.attach(cubeManager);

    return () => {
      CubeActions.detach(cubeManager);
      sceneManager.remove(cube.group);
      cube.group.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials: THREE.Material[] = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      sceneManager.dispose();
    };
  }, []);

  // Absolutely positioned so the canvas never influences the flex layout,
  // which allows the area to shrink when the sidebar grows.
  return <div ref={containerRef} className="absolute inset-0" />;
}
