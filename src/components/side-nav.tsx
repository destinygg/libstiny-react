import { useRender } from "@base-ui/react/use-render";
import { createContext, useContext, useId, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { CircleSmallIcon } from "../utils/icons";

/*
 * A sidebar of links, optionally in labelled groups: "Chat" and its links,
 * then "Account" and its links. Groups are flat sections that stay open,
 * with nothing to expand or collapse.
 */

/** A `<nav>` holding Items and Groups. Name it with an `aria-label`. */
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
      className: cn("flex flex-col gap-0.5 select-none", className),
    },
  });
}

export interface SideNavItemProps extends useRender.ComponentProps<"a"> {
  /** The current page. Also sets `aria-current="page"`. */
  active?: boolean;
  /**
   * The icon before the label, sized to 20px. Every Item has one, so the
   * labels line up: without it, a small circle stands in.
   */
  icon?: ReactNode;
}

/**
 * A link: its `icon`, then its children as the label. Pass a router link
 * through `render`, e.g. `render={<Link to="/" />}`.
 */
export function SideNavItem({
  active = false,
  icon,
  render,
  ref,
  className,
  children,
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
          "hover:bg-neutral-3 hover:text-foreground data-active:bg-neutral-4 data-active:text-foreground data-active:hover:bg-neutral-5",
          "outline-none focus-visible:outline-2 focus-visible:outline-primary-9",
          "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        ],
        className,
      ),
      children: (
        <>
          {icon ?? <CircleSmallIcon />}
          {children}
        </>
      ),
    },
  });
}

interface GroupContextValue {
  labelId: string;
}

const GroupContext = createContext<GroupContextValue | null>(null);

/**
 * A section of Items under a GroupLabel, which names it for assistive
 * technology. It's set apart from what's around it by more space than
 * between Items.
 */
export function SideNavGroup({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  const labelId = useId();
  const element = useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      role: "group",
      "aria-labelledby": labelId,
      ...props,
      className: cn(
        "flex flex-col gap-0.5 not-first:mt-4 [&+*]:mt-4",
        className,
      ),
    },
  });
  return (
    <GroupContext.Provider value={{ labelId }}>{element}</GroupContext.Provider>
  );
}

/**
 * The Group's heading, in smaller, dimmer text than its Items. A `<div>` by default; render
 * a heading if it suits the page outline.
 */
export function SideNavGroupLabel({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  const group = useContext(GroupContext);
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      id: group?.labelId,
      ...props,
      // Inset like an Item, so the label lines up with the icons.
      className: cn(
        "px-4 pt-2 pb-1 text-body-200 font-semibold text-foreground-subtle",
        className,
      ),
    },
  });
}

export const SideNav = {
  Root: SideNavRoot,
  Item: SideNavItem,
  Group: SideNavGroup,
  GroupLabel: SideNavGroupLabel,
};
