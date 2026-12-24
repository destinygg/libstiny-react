import { cva } from "class-variance-authority";
import { Children, type ComponentProps, type CSSProperties } from "react";
import { cn } from "../utils/cn";
import { CheckIcon } from "../utils/icons";

/*
 * Progress through a fixed sequence, such as a multi-page form: one Step per
 * stage, each a bar with a numbered label beneath. Steps share the width
 * equally. Done and current steps are filled in white, upcoming ones grey.
 *
 * Below 28rem of its own width, the labels would be cut off, so it shows
 * just the bars and one line for the current step: "Step 2 of 4: Details".
 * Assistive technology still gets the whole list.
 */

/** An ordered list of Steps. Name it with an `aria-label`. */
export function StepperRoot({
  className,
  style,
  children,
  ...props
}: ComponentProps<"ol">) {
  // The total for "Step 2 of 4", read by CSS as a counter.
  const total = Children.toArray(children).length;
  return (
    <ol
      className={cn(
        "@container relative m-0 flex list-none gap-2 p-0 [counter-reset:step_total_var(--steps)]",
        className,
      )}
      style={{ "--steps": total, ...style } as CSSProperties}
      {...props}
    >
      {children}
    </ol>
  );
}

type StepStatus = "complete" | "current" | "upcoming";

const stepVariants = cva(
  [
    "flex min-w-0 flex-1 flex-col gap-2 [counter-increment:step]",
    "before:h-1 before:rounded-full before:content-['']",
    // Narrow: just the bars, with room beneath for the current step's line.
    "@max-md:pb-7",
  ],
  {
    variants: {
      status: {
        complete: "text-foreground-muted before:bg-foreground",
        current: "font-semibold text-foreground before:bg-foreground",
        upcoming: "text-foreground-subtle before:bg-neutral-6",
      },
    },
  },
);

// The number, or a check once done, in the label's color.
const markerClassName =
  "flex shrink-0 items-center tabular-nums @max-md:hidden";

export interface StepperStepProps extends ComponentProps<"li"> {
  /** Defaults to "upcoming". The current step gets `aria-current="step"`. */
  status?: StepStatus;
}

/** A stage, numbered by its place in the list, with a check once done. */
export function StepperStep({
  status = "upcoming",
  className,
  children,
  ...props
}: StepperStepProps) {
  const current = status === "current";
  return (
    <li
      aria-current={current ? "step" : undefined}
      data-status={status}
      className={cn(stepVariants({ status }), className)}
      {...props}
    >
      <span
        className={cn(
          "flex items-center gap-1.5 pr-3 text-body-200",
          // Narrow, the current step's line spans the whole stepper, and the
          // others' labels are left to assistive technology.
          current
            ? "@max-md:absolute @max-md:inset-x-0 @max-md:bottom-0 @max-md:pr-0"
            : "@max-md:sr-only",
        )}
      >
        <span aria-hidden className={markerClassName}>
          {status === "complete" ? (
            <CheckIcon className="size-4" strokeWidth={2.5} />
          ) : (
            <span className="before:content-[counter(step)]" />
          )}
        </span>
        {status === "complete" && <span className="sr-only">Completed: </span>}
        <span className="truncate">
          {current && (
            <span
              aria-hidden
              className="hidden font-normal text-foreground-muted @max-md:inline before:content-['Step_'_counter(step)_'_of_'_counter(total)_':_']"
            />
          )}
          {children}
        </span>
      </span>
    </li>
  );
}

export const Stepper = {
  Root: StepperRoot,
  Step: StepperStep,
};
