import { Check } from "lucide-react";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

import { SolveStep } from "./roadmap.constants";
import { getConnectorClasses } from "./roadmap.utils";

export interface SolveRoadmapItemProps {
  step: SolveStep;
  isCompleted: boolean;
  isFirst: boolean;
  isLast: boolean;
}

export function SolveRoadmapItem({
  step,
  isCompleted,
  isFirst,
  isLast,
}: SolveRoadmapItemProps) {
  const { value, step: stepNumber, title, description } = step;

  return (
    <div className="relative flex gap-3">
      {/* Vertical continuous roadmap connector line */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute left-3 w-0.5 -translate-x-1/2 bg-border transition-colors",
          getConnectorClasses(isFirst, isLast),
        )}
      />

      {/* Step Status Badge (Read-only status indicator, managed by system) */}
      <div className="relative z-10 pt-2">
        <div
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold transition-all shadow-xs select-none",
            isCompleted
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground",
          )}
          aria-hidden="true"
        >
          {isCompleted ? (
            <Check className="size-3.5 stroke-[2.5]" />
          ) : (
            stepNumber
          )}
        </div>
      </div>

      {/* Accordion content */}
      <AccordionItem value={value} className="flex-1 border-none">
        <AccordionTrigger className="py-2 text-sm font-medium hover:no-underline">
          <span
            className={cn(
              "transition-colors",
              isCompleted &&
                "text-muted-foreground line-through decoration-muted-foreground/60 font-normal",
            )}
          >
            {title}
          </span>
        </AccordionTrigger>
        <AccordionContent className="text-xs text-muted-foreground pb-4 leading-relaxed">
          {description}
        </AccordionContent>
      </AccordionItem>
    </div>
  );
}
