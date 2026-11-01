import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

export interface SectionHeaderProps extends ComponentProps<"div"> {
  /** The heading level. Defaults to 2. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

/**
 * A section's heading, underlined by a short primary bar. The bar is as wide
 * as the heading, less 3rem.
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
      <span aria-hidden className="mr-12 h-2 rounded-full bg-primary-9" />
    </div>
  );
}
