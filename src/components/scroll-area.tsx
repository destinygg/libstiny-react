import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import type { ReactNode } from "react";
import { cn, withBase } from "../utils/cn";

const scrollbarClassName = [
  "flex touch-none p-0.5 select-none",
  // Shows while the pointer is over the area or it's scrolling.
  "opacity-0 transition-opacity duration-150 data-hovering:opacity-100 data-scrolling:opacity-100 data-scrolling:duration-0",
  "data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col",
].join(" ");

export interface ScrollAreaProps extends Omit<
  BaseScrollArea.Root.Props,
  "children"
> {
  children?: ReactNode;
  /** Which ways it scrolls. Defaults to "vertical". */
  orientation?: "vertical" | "horizontal" | "both";
  /** Fades the top and bottom edges while there's more to scroll to. */
  fade?: boolean;
  /** Props for the scrolling element, such as `aria-label`. */
  viewportProps?: BaseScrollArea.Viewport.Props;
}

/**
 * A scrolling region with thin themed scrollbars that show on hover, for
 * chat and long panels. Give it a height, or put it in a flex column with
 * `min-h-0`.
 */
export function ScrollArea({
  orientation = "vertical",
  fade = false,
  viewportProps,
  className,
  children,
  ...props
}: ScrollAreaProps) {
  const vertical = orientation !== "horizontal";
  const horizontal = orientation !== "vertical";
  return (
    <BaseScrollArea.Root
      className={withBase("relative flex min-h-0 overflow-hidden", className)}
      {...props}
    >
      <BaseScrollArea.Viewport
        {...viewportProps}
        className={withBase(
          cn(
            "min-h-0 flex-1 overscroll-contain rounded-[inherit] outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-primary-9",
            fade &&
              "[--fade:2rem] [mask-image:linear-gradient(to_bottom,transparent,black_min(var(--fade),var(--scroll-area-overflow-y-start,0px)),black_calc(100%-min(var(--fade),var(--scroll-area-overflow-y-end,0px))),transparent)]",
          ),
          viewportProps?.className,
        )}
      >
        {children}
      </BaseScrollArea.Viewport>
      {vertical && (
        <BaseScrollArea.Scrollbar
          orientation="vertical"
          className={scrollbarClassName}
        >
          <BaseScrollArea.Thumb className="w-full rounded-full bg-neutral-7 hover:bg-neutral-8" />
        </BaseScrollArea.Scrollbar>
      )}
      {horizontal && (
        <BaseScrollArea.Scrollbar
          orientation="horizontal"
          className={scrollbarClassName}
        >
          <BaseScrollArea.Thumb className="h-full rounded-full bg-neutral-7 hover:bg-neutral-8" />
        </BaseScrollArea.Scrollbar>
      )}
    </BaseScrollArea.Root>
  );
}
