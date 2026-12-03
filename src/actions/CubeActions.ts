import type { CubeManager } from "../manager/CubeManager";
import { useCubeStore } from "../store/cubeStore";

/**
 * Thin controller between the React UI and CubeManager.
 * Updates the Zustand store when operations start and finish.
 */
class CubeActionsController {
  private manager: CubeManager | null = null;

  /** Registers the active CubeManager (called once the scene is ready). */
  public attach(manager: CubeManager): void {
    this.manager = manager;
  }

  /** Unregisters the manager if it is the currently attached one. */
  public detach(manager: CubeManager): void {
    if (this.manager === manager) {
      this.manager = null;
      useCubeStore.setState({
        isBusy: false,
        isScrambling: false,
        isResetting: false,
      });
    }
  }

  public async reset(): Promise<void> {
    const manager = this.manager;
    const store = useCubeStore.getState();

    if (!manager || store.isBusy) return;

    store.setBusy(true);
    store.setResetting(true);

    try {
      await manager.reset();
    } finally {
      if (this.manager === manager) {
        useCubeStore.setState({ isBusy: false, isResetting: false });
      }
    }
  }

  public async scramble(): Promise<void> {
    const manager = this.manager;
    const store = useCubeStore.getState();

    if (!manager || store.isBusy) return;

    store.setBusy(true);
    store.setScrambling(true);

    try {
      await manager.scramble(undefined, store.animateScramble);
    } finally {
      if (this.manager === manager) {
        useCubeStore.setState({ isBusy: false, isScrambling: false });
      }
    }
  }
}

export const CubeActions = new CubeActionsController();
