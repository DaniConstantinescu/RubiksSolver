import { createSolvedCube } from "../domain/CubeState";

import type { CubeState } from "../domain/types";

import { applyMove, type Move } from "../engine/MoveEngine";

import { RubikCube } from "../cube/RubikCube";
import { AnimationController } from "../animation/AnimationController";

import { generateScramble, scrambleCube } from "../engine/Scramble";

export class CubeManager {
  private state: CubeState;

  private readonly animationController: AnimationController;

  private queue: Promise<void> = Promise.resolve();

  constructor(private readonly cube: RubikCube) {
    this.state = createSolvedCube();

    this.animationController = new AnimationController(cube);

    this.cube.setState(this.state);
  }

  /**
   * Adaugă o operație în coada de execuție.
   */
  private enqueue(operation: () => Promise<void>): Promise<void> {
    const result = this.queue.then(operation);

    // O eroare nu trebuie să blocheze permanent coada.
    this.queue = result.catch((error) => {
      console.error("Cube operation failed:", error);
    });

    return result;
  }

  /**
   * Execută o singură mutare.
   */
  public move(move: Move): Promise<void> {
    return this.enqueue(() => this.executeMove(move));
  }

  /**
   * Execută o secvență de mutări, în ordine.
   */
  public moves(moves: Move[]): Promise<void> {
    return this.enqueue(async () => {
      for (const move of moves) {
        await this.executeMove(move);
      }
    });
  }

  /**
   * Calculează următoarea stare, animează mutarea
   * și sincronizează reprezentarea vizuală.
   */
  private async executeMove(move: Move): Promise<void> {
    const nextState = applyMove(this.state, move);

    await this.animationController.animateMove(move);

    this.state = nextState;

    this.cube.setState(this.state);
  }

  /**
   * Resetează atât starea logică, cât și pozițiile fizice.
   */
  public reset(): Promise<void> {
    return this.enqueue(async () => {
      this.state = createSolvedCube();

      this.cube.resetPhysical();
      this.cube.setState(this.state);
    });
  }

  /**
   * Returnează o copie a stării actuale.
   */
  public getState(): CubeState {
    return structuredClone(this.state);
  }

  public setState(state: CubeState): void {
    this.state = structuredClone(state);
    this.cube.setState(this.state);
  }

  /**
   * Scramblează cubul, cu mutări animate sau instantaneu.
   */
  public scramble(numberOfMoves = 25, animate = true): Promise<Move[]> {
    const moves = generateScramble(numberOfMoves);

    const operation = this.enqueue(async () => {
      if (animate) {
        for (const move of moves) {
          await this.executeMove(move);
        }

        return;
      }

      this.state = moves.reduce(
        (currentState, move) => applyMove(currentState, move),
        this.state,
      );

      this.cube.resetPhysical();
      this.cube.setState(this.state);
    });

    return operation.then(() => moves);
  }

  /**
   * Creează o stare scrambled pornind de la cubul rezolvat.
   */
  public createScrambledState(numberOfMoves = 25): CubeState {
    return scrambleCube(createSolvedCube(), numberOfMoves);
  }
}
