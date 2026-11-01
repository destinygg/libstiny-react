import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

/**
 * A placeholder shape for content that's loading. A line of text by
 * default; size it with classes for anything else, e.g. `size-8 rounded-full`
 * for an avatar. Hidden from assistive technology: mark the loading region
 * with `aria-busy` instead.
 */
export function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn(
        "h-4 animate-pulse rounded-sm bg-neutral-3 motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}
