import { useState } from "react";
import {
  Clapperboard,
  Loader2,
  RotateCcw,
  Shuffle,
  Zap,
} from "lucide-react";

import { CubeActions } from "@/actions/CubeActions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCubeStore } from "@/store/cubeStore";

import { ResizablePanel } from "../ResizablePanel";
import { SolveRoadmap } from "./SolveRoadmap";

export function Sidebar() {
  const [completedSteps] = useState<Set<string>>(() => new Set());

  const isBusy = useCubeStore((state) => state.isBusy);
  const isScrambling = useCubeStore((state) => state.isScrambling);
  const isResetting = useCubeStore((state) => state.isResetting);
  const animateScramble = useCubeStore((state) => state.animateScramble);
  const setAnimateScramble = useCubeStore((state) => state.setAnimateScramble);

  return (
    <ResizablePanel
      defaultWidth="25vw"
      minWidthRem={16}
      maxWidthRem={32}
      className="bg-card text-card-foreground"
    >
      <div className="flex h-full flex-col gap-6 overflow-y-auto p-4">
        <h1 className="text-lg font-semibold tracking-tight">
          Rubik&apos;s Solver
        </h1>

        <div className="flex flex-col gap-2">
          <Button
            variant="outline"
            disabled={isBusy}
            onClick={() => void CubeActions.reset()}
          >
            {isResetting ? <Loader2 className="animate-spin" /> : <RotateCcw />}
            Reset Cube
          </Button>

          <div className="flex">
            <Button
              className="flex-1 rounded-r-none"
              disabled={isBusy}
              onClick={() => void CubeActions.scramble()}
            >
              {isScrambling ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Shuffle />
              )}
              Scramble
            </Button>

            <Button
              role="switch"
              aria-checked={animateScramble}
              aria-label="Animate scramble"
              title={animateScramble ? "Animated scramble" : "Instant scramble"}
              size="icon"
              disabled={isBusy}
              onClick={() => setAnimateScramble(!animateScramble)}
              className={cn(
                "rounded-l-none border-l border-l-background/20",
                !animateScramble && "bg-primary/60",
              )}
            >
              {animateScramble ? <Clapperboard /> : <Zap />}
            </Button>
          </div>
        </div>

        <SolveRoadmap completedSteps={completedSteps} />
      </div>
    </ResizablePanel>
  );
}
