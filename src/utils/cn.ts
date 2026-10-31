import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge only knows Tailwind's default theme. Without these, it reads
// `text-body-200` as a text color and drops it when merged with
// `text-foreground`.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "body-100",
        "body-200",
        "body-300",
        "body-400",
        "body-500",
        "display-100",
        "display-200",
        "display-300",
        "display-400",
        "display-500",
        "display-600",
        "label",
      ],
      shadow: ["popover", "glow-primary"],
      ease: ["out-quart", "in-out-quart"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ClassName<State> = string | ((state: State) => string | undefined);

/**
 * Puts a part's own classes before the consumer's. Base UI parts accept
 * `className` as a function of their state, so this keeps that form working
 * and merges after the consumer's function runs.
 */
export function withBase<State>(
  base: string,
  className: ClassName<State> | undefined,
): ClassName<State> {
  if (typeof className === "function") {
    return (state) => cn(base, className(state));
  }
  return cn(base, className);
}
