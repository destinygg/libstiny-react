import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

/*
 * Progress through a fixed sequence, such as a multi-page form: one Step per
 * stage, each a bar with a label beneath. Steps share the width equally.
 */

/** An ordered list of Steps. Name it with an `aria-label`. */
export function StepperRoot({ className, ...props }: ComponentProps<"ol">) {
  return (
    <ol className={cn("m-0 flex list-none gap-2 p-0", className)} {...props} />
  );
}

type StepStatus = "complete" | "current" | "upcoming";

const stepVariants = cva(
  [
    "flex min-w-0 flex-1 flex-col gap-2",
    "before:h-0.5 before:rounded-full before:content-['']",
  ],
  {
    variants: {
      status: {
        complete: "text-success-11 before:bg-success-9",
        current: "text-primary-11 before:bg-primary-9",
        upcoming: "text-foreground-muted before:bg-neutral-9",
      },
    },
  },
);

export interface StepperStepProps extends ComponentProps<"li"> {
  /** Defaults to "upcoming". The current step gets `aria-current="step"`. */
  status?: StepStatus;
}

export function StepperStep({
  status = "upcoming",
  className,
  children,
  ...props
}: StepperStepProps) {
  return (
    <li
      aria-current={status === "current" ? "step" : undefined}
      data-status={status}
      className={cn(stepVariants({ status }), className)}
      {...props}
    >
      <span className="flex items-center gap-1 pr-3 text-label uppercase">
        <span aria-hidden className="flex size-5 items-center justify-center">
          <span className="size-1 rounded-full bg-current" />
        </span>
        {status === "complete" && <span className="sr-only">Completed: </span>}
        <span className="truncate">{children}</span>
      </span>
    </li>
  );
}

export const Stepper = {
  Root: StepperRoot,
  Step: StepperStep,
};
