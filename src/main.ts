import "./style.css";

import { SceneManager } from "./renderer/SceneManager";
import { RubikCube } from "./cube/RubikCube";
import { CubeManager } from "./manager/CubeManager";

const container = document.querySelector<HTMLDivElement>("#app");

if (!container) {
  throw new Error("App container not found");
}

const sceneManager = new SceneManager(container);

const cube = new RubikCube();
const cubeManager = new CubeManager(cube);

sceneManager.add(cube.group);

// Expose for development
(window as any).rubikCube = cube;
(window as any).cubeManager = cubeManager;
(window as any).sceneManager = sceneManager;
