import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

interface ResizablePanelProps {
  children: ReactNode;
  /** Initial width as a CSS length. */
  defaultWidth: string;
  /** Minimum width in rem. */
  minWidthRem: number;
  /** Maximum width in rem. */
  maxWidthRem: number;
  className?: string;
}

const KEYBOARD_STEP_PX = 16;

function remToPx(rem: number): number {
  return rem * parseFloat(getComputedStyle(document.documentElement).fontSize);
}

/**
 * Left-docked panel whose right edge can be dragged to change its width.
 */
export function ResizablePanel({
  children,
  defaultWidth,
  minWidthRem,
  maxWidthRem,
  className,
}: ResizablePanelProps) {
  const panelRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const clamp = useCallback(
    (value: number): number =>
      Math.min(Math.max(value, remToPx(minWidthRem)), remToPx(maxWidthRem)),
    [minWidthRem, maxWidthRem],
  );

  const currentWidth = (): number =>
    panelRef.current?.getBoundingClientRect().width ?? 0;

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDragging || !panelRef.current) return;

    const left = panelRef.current.getBoundingClientRect().left;
    setWidth(clamp(event.clientX - left));
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setWidth(clamp(currentWidth() - KEYBOARD_STEP_PX));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setWidth(clamp(currentWidth() + KEYBOARD_STEP_PX));
    }
  };

  return (
    <aside
      ref={panelRef}
      className={cn(
        "relative h-full shrink-0",
        isDragging && "select-none",
        className,
      )}
      style={{
        width:
          width !== null
            ? `${width}px`
            : `clamp(${minWidthRem}rem, ${defaultWidth}, ${maxWidthRem}rem)`,
        minWidth: `${minWidthRem}rem`,
        maxWidth: `${maxWidthRem}rem`,
      }}
    >
      {children}

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize sidebar"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className={cn(
          "group absolute inset-y-0 -right-1 z-10 flex w-2 cursor-col-resize touch-none justify-center outline-none",
        )}
      >
        <div
          className={cn(
            "h-full w-px bg-border transition-colors group-hover:w-0.5 group-hover:bg-ring group-focus-visible:bg-ring",
            isDragging && "w-0.5 bg-ring",
          )}
        />
      </div>

      {/* Keeps the resize cursor and blocks text selection while dragging. */}
      {isDragging && (
        <div className="fixed inset-0 z-50 cursor-col-resize select-none" />
      )}
    </aside>
  );
}
