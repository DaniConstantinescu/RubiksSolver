import "./style.css";

import { SceneManager } from "./renderer/SceneManager";
import { RubikCube } from "./cube/RubikCube";
import { applyMove, applyMoves, type Move } from "./engine/MoveEngine";
import { createSolvedCube } from "./domain/CubeState";

const container = document.querySelector<HTMLDivElement>("#app");

if (!container) {
  throw new Error("App container not found");
}

const sceneManager = new SceneManager(container);
const cube = new RubikCube();

sceneManager.add(cube.group);

// API pentru testare din consola browserului
const rubik = {
  move(move: Move) {
    const nextState = applyMove(cube.getState(), move);
    cube.setState(nextState);
  },

  moves(moves: Move[]) {
    const nextState = applyMoves(cube.getState(), moves);
    cube.setState(nextState);
  },

  reset() {
    cube.setState(createSolvedCube());
  },

  state() {
    return cube.getState();
  },
};

// Expose for development
(window as any).rubikCube = cube;
(window as any).sceneManager = sceneManager;
(window as any).rubik = rubik;
