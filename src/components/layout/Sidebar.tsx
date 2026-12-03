import { Clapperboard, Loader2, RotateCcw, Shuffle, Zap } from "lucide-react";

import { CubeActions } from "@/actions/CubeActions";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCubeStore } from "@/store/cubeStore";

import { ResizablePanel } from "./ResizablePanel";

const SOLVE_STEPS = [
  {
    value: "step-1",
    step: 1,
    title: "The Daisy",
    description:
      "Build a White Daisy around the Yellow CENTER. Locate a white EDGE and bring it to the UP face. Continue until all of your white EDGEs are surrounding the yellow CENTER.",
  },
  {
    value: "step-2",
    step: 2,
    title: "The White Cross",
    description:
      "Continuing with the yellow face on top, move all of the white EDGE pieces to the white face. Match the white EDGE piece's adjoining tile to its CENTER piece, then rotate it to the bottom.",
  },
  {
    value: "step-3",
    step: 3,
    title: "The White Corners",
    description:
      "Locate the white CORNER pieces, then move them to the white face on the bottom, so that the two other adjoining tiles on each CORNER piece match their center faces.",
  },
  {
    value: "step-4",
    step: 4,
    title: "The Middle Layer",
    description:
      "Look for EDGE pieces that don't have a yellow tile. Then, move them into position between the CENTER pieces matching the colors on that EDGE piece.",
  },
  {
    value: "step-5",
    step: 5,
    title: "The Yellow Cross",
    description:
      "Adjust all of the yellow EDGE pieces to be face up on the UP face surrounding the yellow CENTER until the yellow cross appears on top of your Cube.",
  },
  {
    value: "step-6",
    step: 6,
    title: "The Yellow Face",
    description:
      "Flip the yellow CORNERs on the UP face so that all of the yellow tiles face up, completing the entire yellow face on your Cube.",
  },
  {
    value: "step-7",
    step: 7,
    title: "The Yellow Corners",
    description:
      "Rotate and place the yellow CORNER pieces in their correct corner positions so the colors line up with the matching faces.",
  },
  {
    value: "step-8",
    step: 8,
    title: "The Yellow Edges",
    description:
      "Cycle and position the remaining yellow EDGE pieces into place to complete the entire Rubik's Cube.",
  },
];

export function Sidebar() {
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

        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Solve Steps
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {SOLVE_STEPS.map((step) => (
              <AccordionItem key={step.value} value={step.value}>
                <AccordionTrigger className="py-3 text-sm">
                  <span>
                    Step {step.step}: {step.title}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-xs text-muted-foreground">
                  {step.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </ResizablePanel>
  );
}
