import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

export interface SectionHeaderProps extends ComponentProps<"div"> {
  /** The heading level. Defaults to 2. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

/**
 * A section's heading, underlined by a short primary bar. The bar is as wide
 * as the heading, less 3rem, but at least 2rem so a short heading keeps it.
 */
export function SectionHeader({
  level = 2,
  className,
  children,
  ...props
}: SectionHeaderProps) {
  const Heading = `h${level}` as const;
  return (
    <div className={cn("inline-grid gap-3", className)} {...props}>
      <Heading className="m-0 font-display text-display-300 font-semibold text-foreground">
        {children}
      </Heading>
      <span
        aria-hidden
        className="h-2 w-[max(2rem,calc(100%-3rem))] rounded-full bg-primary-9"
      />
    </div>
  );
}
