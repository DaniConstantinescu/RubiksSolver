import { create } from "zustand";

/**
 * UI-only state. The cube itself (logical state and Three.js objects)
 * lives in CubeManager / RubikCube and is intentionally not mirrored here.
 */
interface CubeUIState {
  /** True while any cube operation is queued or running. */
  isBusy: boolean;
  isScrambling: boolean;
  isResetting: boolean;
  /** Whether scrambling is animated move by move. */
  animateScramble: boolean;

  setBusy: (isBusy: boolean) => void;
  setScrambling: (isScrambling: boolean) => void;
  setResetting: (isResetting: boolean) => void;
  setAnimateScramble: (animateScramble: boolean) => void;
}

export const useCubeStore = create<CubeUIState>((set) => ({
  isBusy: false,
  isScrambling: false,
  isResetting: false,
  animateScramble: true,

  setBusy: (isBusy) => set({ isBusy }),
  setScrambling: (isScrambling) => set({ isScrambling }),
  setResetting: (isResetting) => set({ isResetting }),
  setAnimateScramble: (animateScramble) => set({ animateScramble }),
}));
