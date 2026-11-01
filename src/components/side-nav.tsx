import { Collapsible } from "@base-ui/react/collapsible";
import { useRender } from "@base-ui/react/use-render";
import { cn, withBase } from "../utils/cn";
import { ChevronDownIcon } from "../utils/icons";

/*
 * A sidebar of links, optionally grouped into categories that collapse.
 * Categories are Base UI's Collapsible, so the panel animates its height,
 * and a collapsed one still opens when the browser's find-in-page matches a
 * link inside it.
 */

/** A `<nav>` holding Items and Categories. Name it with an `aria-label`. */
export function SideNavRoot({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"nav">) {
  return useRender({
    defaultTagName: "nav",
    render,
    ref,
    props: {
      ...props,
      className: cn("flex flex-col gap-2 select-none", className),
    },
  });
}

export interface SideNavItemProps extends useRender.ComponentProps<"a"> {
  /** The current page. Also sets `aria-current="page"`. */
  active?: boolean;
}

/**
 * A link. Pass a router link through `render`, e.g.
 * `render={<Link to="/" />}`.
 */
export function SideNavItem({
  active = false,
  render,
  ref,
  className,
  ...props
}: SideNavItemProps) {
  return useRender({
    defaultTagName: "a",
    render,
    ref,
    state: { active },
    props: {
      "aria-current": active ? "page" : undefined,
      ...props,
      className: cn(
        [
          "flex h-10 shrink-0 cursor-pointer items-center gap-4 rounded-md px-4",
          "text-body-300 font-medium text-foreground-muted no-underline transition-colors duration-150",
          "hover:text-foreground data-active:bg-neutral-4 data-active:text-foreground data-active:hover:bg-neutral-5",
          "outline-none focus-visible:outline-2 focus-visible:outline-primary-9",
          "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        ],
        className,
      ),
    },
  });
}

/** A collapsible group of Items. Open by default. */
export function SideNavCategory({
  defaultOpen = true,
  className,
  ...props
}: Collapsible.Root.Props) {
  return (
    <Collapsible.Root
      defaultOpen={defaultOpen}
      className={withBase("flex flex-col gap-1", className)}
      {...props}
    />
  );
}

/** The category's heading, which opens and closes it. Ends in a chevron. */
export function SideNavCategoryTrigger({
  className,
  children,
  ...props
}: Collapsible.Trigger.Props) {
  return (
    <Collapsible.Trigger
      className={withBase(
        [
          "group/trigger flex h-8 w-full cursor-pointer items-center gap-2 rounded-xs px-2 text-left",
          "text-body-200 font-bold text-foreground-subtle transition-colors duration-150 hover:text-foreground",
          "outline-none focus-visible:outline-2 focus-visible:outline-primary-9",
          "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        ].join(" "),
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon className="ml-auto size-5 transition-transform duration-150 group-data-panel-open/trigger:rotate-180 motion-reduce:transition-none" />
    </Collapsible.Trigger>
  );
}

/** The category's Items, indented behind a rule. */
export function SideNavCategoryPanel({
  hiddenUntilFound = true,
  className,
  ...props
}: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      hiddenUntilFound={hiddenUntilFound}
      className={withBase(
        [
          "relative flex flex-col gap-2 overflow-hidden pl-9",
          // The rule, centered in the indent.
          "before:absolute before:inset-y-0 before:left-[calc(1.125rem-1px)] before:w-0.5 before:bg-neutral-5 before:content-['']",
          "h-(--collapsible-panel-height) transition-[height] duration-200 ease-out-quart motion-reduce:transition-none",
          "data-starting-style:h-0 data-ending-style:h-0",
        ].join(" "),
        className,
      )}
      {...props}
    />
  );
}

export const SideNav = {
  Root: SideNavRoot,
  Item: SideNavItem,
  Category: SideNavCategory,
  CategoryTrigger: SideNavCategoryTrigger,
  CategoryPanel: SideNavCategoryPanel,
};
