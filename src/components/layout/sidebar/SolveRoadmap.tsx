import { Accordion } from "@/components/ui/accordion";

import { SOLVE_STEPS } from "./roadmap.constants";
import { SolveRoadmapItem } from "./SolveRoadmapItem";

export interface SolveRoadmapProps {
  completedSteps: Set<string>;
}

export function SolveRoadmap({ completedSteps }: SolveRoadmapProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Solve Roadmap
        </h2>
        <span className="text-xs text-muted-foreground font-medium">
          {completedSteps.size} / {SOLVE_STEPS.length}
        </span>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {SOLVE_STEPS.map((step, index) => (
          <SolveRoadmapItem
            key={step.value}
            step={step}
            isCompleted={completedSteps.has(step.value)}
            isFirst={index === 0}
            isLast={index === SOLVE_STEPS.length - 1}
          />
        ))}
      </Accordion>
    </div>
  );
}
