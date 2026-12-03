import { createSolvedCube } from "../domain/CubeState";

import type { CubeState } from "../domain/types";

import { applyMove, applyMoves, type Move } from "../engine/MoveEngine";

import { RubikCube } from "../cube/RubikCube";

export class CubeManager {
  private state: CubeState;

  constructor(private readonly cube: RubikCube) {
    this.state = createSolvedCube();

    // Sincronizăm reprezentarea 3D cu starea inițială.
    this.cube.setState(this.state);
  }

  /**
   * Execută o singură mutare.
   */
  public move(move: Move): void {
    this.state = applyMove(this.state, move);

    this.sync();
  }

  /**
   * Execută o secvență de mutări.
   */
  public moves(moves: Move[]): void {
    this.state = applyMoves(this.state, moves);

    this.sync();
  }

  /**
   * Resetează cubul la starea rezolvată.
   */
  public reset(): void {
    this.state = createSolvedCube();

    this.sync();
  }

  /**
   * Returnează starea logică actuală.
   */
  public getState(): CubeState {
    return structuredClone(this.state);
  }

  /**
   * Sincronizează starea logică și reprezentarea 3D.
   */
  private sync(): void {
    this.cube.setState(this.state);
  }
}
