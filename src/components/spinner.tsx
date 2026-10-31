import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

/**
 * A spinning ring in the current text color, sized to the text by default.
 * Hidden from assistive technology unless given an `aria-label`; announce the
 * loading state on the region that's busy instead (for example `aria-busy`).
 */
export function Spinner({
  className,
  "aria-label": label,
  ...props
}: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        // Keeps turning under reduced motion, only slower: a still spinner
        // reads as broken.
        "h-[1em] w-[1em] shrink-0 animate-spin motion-reduce:animate-[spin_1.5s_linear_infinite]",
        className,
      )}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.25"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
