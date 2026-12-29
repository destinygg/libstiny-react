import { useRender } from "@base-ui/react/use-render";
import { cn } from "../utils/cn";

/*
 * The bar across the top of a page: a logo, links, and actions on the
 * right. Root is a <header>; put the links in Links, which is the <nav>.
 */

export function NavbarRoot({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"header">) {
  return useRender({
    defaultTagName: "header",
    render,
    ref,
    props: {
      ...props,
      className: cn("flex items-center gap-6 py-5", className),
    },
  });
}

/** A `<nav>` holding Items or IconItems. Name it with an `aria-label`. */
export function NavbarLinks({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"nav">) {
  return useRender({
    defaultTagName: "nav",
    render,
    ref,
    props: { ...props, className: cn("flex items-center gap-2", className) },
  });
}

export interface NavbarItemProps extends useRender.ComponentProps<"a"> {
  /** The current page. Also sets `aria-current="page"`. */
  active?: boolean;
}

/** A text link. Pass a router link through `render`. */
export function NavbarItem({
  active = false,
  render,
  ref,
  className,
  ...props
}: NavbarItemProps) {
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
          "flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md px-4 whitespace-nowrap",
          "text-body-300 font-medium text-foreground no-underline transition-colors duration-150",
          "hover:bg-neutral-3 active:bg-neutral-2",
          "data-active:bg-primary-3 data-active:text-primary-11 data-active:hover:bg-primary-4 data-active:active:bg-primary-2 data-active:active:text-primary-10",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
          "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        ],
        className,
      ),
    },
  });
}

/** An icon-only link, such as a social link. Give it an `aria-label`. */
export function NavbarIconItem({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        [
          "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-md",
          "text-foreground transition-colors duration-150 hover:text-primary-11",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
          "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        ],
        className,
      ),
    },
  });
}

/** A page title beside the logo, with an optional icon. */
export function NavbarTitle({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"span">) {
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        "inline-flex items-center gap-2 font-display text-display-100 font-semibold text-foreground [&_svg:not([class*='size-'])]:size-5",
        className,
      ),
    },
  });
}

/** The group pushed to the right end, such as sign-in or the user button. */
export function NavbarActions({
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
      className: cn("ml-auto flex items-center gap-4", className),
    },
  });
}

/**
 * The signed-in user's button, usually a Menu trigger:
 * `<Menu.Trigger render={<Navbar.User />}>`.
 */
export function NavbarUser({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"button">) {
  return useRender({
    defaultTagName: "button",
    render,
    ref,
    props: {
      type: "button",
      ...props,
      className: cn(
        [
          "flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-md px-4",
          "bg-black-a-8 text-body-300 font-medium text-foreground transition-colors duration-150",
          "hover:bg-black-a-9 data-popup-open:bg-black-a-9",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
          "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        ],
        className,
      ),
    },
  });
}

export const Navbar = {
  Root: NavbarRoot,
  Links: NavbarLinks,
  Item: NavbarItem,
  IconItem: NavbarIconItem,
  Title: NavbarTitle,
  Actions: NavbarActions,
  User: NavbarUser,
};
