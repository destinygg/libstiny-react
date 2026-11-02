import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

/**
 * A key or shortcut, such as `<Kbd>⌘K</Kbd>`. In a Menu.Item, add
 * `className="ml-auto"` to push it to the end.
 */
export function Kbd({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-xs border border-neutral-7 bg-neutral-3 px-1",
        "font-sans text-[0.6875rem] leading-none font-semibold text-foreground-muted",
        className,
      )}
      {...props}
    />
  );
}
