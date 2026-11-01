import { useRender } from "@base-ui/react/use-render";
import { cn } from "../utils/cn";

/*
 * What a list, pane or tab shows when it has nothing to show: an icon in a
 * tile, a title saying what's missing, an optional line of help, and an
 * optional action.
 */

export interface EmptyRootProps extends useRender.ComponentProps<"div"> {
  /** Takes up the spare space in a flex parent and centers itself in it. */
  fill?: boolean;
}

export function EmptyRoot({
  fill = false,
  render,
  ref,
  className,
  ...props
}: EmptyRootProps) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        "flex flex-col items-center gap-3 px-5 py-10 text-center",
        fill && "flex-1 justify-center",
        className,
      ),
    },
  });
}

/** The tile around the icon. Decorative, so hidden from assistive technology. */
export function EmptyIcon({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      "aria-hidden": true,
      ...props,
      className: cn(
        "flex size-12 shrink-0 items-center justify-center rounded-xl bg-neutral-3 text-foreground-muted",
        "[&_svg:not([class*='size-'])]:size-5",
        className,
      ),
    },
  });
}

/** A `<p>` by default; render a heading if it suits the page outline. */
export function EmptyTitle({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"p">) {
  return useRender({
    defaultTagName: "p",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        "m-0 text-body-400 font-semibold text-foreground",
        className,
      ),
    },
  });
}

export function EmptyDescription({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"p">) {
  return useRender({
    defaultTagName: "p",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        // Pulled up from the root's 12px gap, to sit 4px under the title.
        "m-0 -mt-2 max-w-[44ch] text-body-200 font-normal text-foreground-subtle",
        className,
      ),
    },
  });
}

/** Holds a button, set a little further from the text. */
export function EmptyAction({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      ...props,
      className: cn("mt-2 flex items-center gap-2", className),
    },
  });
}

export const Empty = {
  Root: EmptyRoot,
  Icon: EmptyIcon,
  Title: EmptyTitle,
  Description: EmptyDescription,
  Action: EmptyAction,
};
