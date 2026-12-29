import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { useRender } from "@base-ui/react/use-render";
import { cn, withBase } from "../utils/cn";

export interface CardRootProps extends useRender.ComponentProps<"div"> {
  /** Highlights the card with a primary border, background and glow. */
  prominent?: boolean;
  /**
   * Hover and focus styles for a card that's a link or button as a whole:
   * `<Card.Root interactive render={<a href="/vod/42" />}>`.
   */
  interactive?: boolean;
}

/**
 * The padding comes from `--card-padding`, which `Separator` also reads to
 * reach the card's edges. Change it with `[--card-padding:--spacing(4)]`
 * rather than `p-4`, so separators follow.
 */
export function CardRoot({
  prominent = false,
  interactive = false,
  render,
  ref,
  className,
  ...props
}: CardRootProps) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    // Rendered as `data-prominent` and `data-interactive`, which the parts
    // style against.
    state: { prominent, interactive },
    props: {
      ...props,
      className: cn(
        "group/card flex flex-col gap-4 rounded-lg border border-border bg-surface p-(--card-padding) text-body-200 text-foreground [--card-padding:--spacing(6)]",
        "data-prominent:border-primary-7 data-prominent:bg-primary-2 data-prominent:shadow-glow-primary",
        "data-interactive:cursor-pointer data-interactive:no-underline data-interactive:transition-colors data-interactive:duration-150",
        "data-interactive:hover:border-neutral-8 data-interactive:hover:bg-neutral-3",
        "data-interactive:data-prominent:hover:border-primary-8 data-interactive:data-prominent:hover:bg-primary-3",
        "outline-none data-interactive:focus-visible:outline-2 data-interactive:focus-visible:outline-solid data-interactive:focus-visible:outline-offset-2 data-interactive:focus-visible:outline-primary-9",
        className,
      ),
    },
  });
}

export function CardHeader({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: { ...props, className: cn("flex flex-col gap-1", className) },
  });
}

/** An `<h3>` by default. Use `render={<h2 />}` to fit the page's outline. */
export function CardTitle({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"h3">) {
  return useRender({
    defaultTagName: "h3",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        "m-0 font-display text-display-100 font-semibold text-foreground",
        className,
      ),
    },
  });
}

export function CardDescription({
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
        "m-0 text-body-200 font-semibold break-words text-foreground-subtle group-data-prominent/card:text-primary-11",
        className,
      ),
    },
  });
}

export function CardContent({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: { ...props, className: cn("flex-1 text-body-200", className) },
  });
}

export function CardFooter({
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
      className: cn("flex flex-wrap items-center gap-x-4 gap-y-2", className),
    },
  });
}

/**
 * A rule across the whole card, splitting it into sections, such as a footer
 * of actions. Spaced to match the card's padding, and two steps fainter than
 * the card's border, so it reads as a division inside the card rather than an
 * edge. Blue in a prominent card. For a lighter break within the content,
 * use a plain `Separator`.
 */
export function CardSeparator({
  className,
  ...props
}: Omit<BaseSeparator.Props, "orientation">) {
  return (
    <BaseSeparator
      className={withBase(
        // The card's gap plus this margin make up its padding on each side.
        "-mx-(--card-padding) my-2 h-px shrink-0 bg-neutral-4 group-data-prominent/card:bg-primary-5",
        className,
      )}
      {...props}
    />
  );
}

export const Card = {
  Root: CardRoot,
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
  Separator: CardSeparator,
};
