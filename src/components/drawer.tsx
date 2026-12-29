import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { useRender } from "@base-ui/react/use-render";
import { useId, type ReactNode } from "react";
import { cn, withBase } from "../utils/cn";
import { XIcon } from "../utils/icons";
import { Button } from "./button";

/*
 * Two ways to use the drawer:
 *
 * - Off-canvas: Root, Trigger, Popup and Close are Base UI's Drawer, which
 *   adds the focus trap, Escape and outside-click dismissal, scroll lock and
 *   swipe to dismiss.
 * - Inline: Panel is the same surface in the page flow, for a sidebar that's
 *   always shown.
 *
 * Fill either with Nav, Section, Item, Footer and ActionFooter.
 */

const panelClassName =
  "flex flex-col gap-5 border-border bg-surface p-6 text-foreground";

export type DrawerRootProps = BaseDrawer.Root.Props;

/**
 * Base UI's Drawer root. `swipeDirection` picks the edge: `"left"` (the
 * default) slides in from the left, `"right"` from the right, and `"down"`
 * makes it a sheet that rises from the bottom, often better for actions on
 * phones.
 */
export function DrawerRoot({
  swipeDirection = "left",
  ...props
}: DrawerRootProps) {
  return <BaseDrawer.Root swipeDirection={swipeDirection} {...props} />;
}

export const DrawerTrigger = BaseDrawer.Trigger;
export const DrawerClose = BaseDrawer.Close;

export interface DrawerPopupProps extends BaseDrawer.Popup.Props {
  /** Props for the portal, such as `container` or `keepMounted`. */
  portalProps?: BaseDrawer.Portal.Props;
}

/**
 * The off-canvas panel, rendered into a portal over a backdrop, on the edge
 * the Root's `swipeDirection` names. Give it an `aria-label`, since a drawer
 * usually has no visible title.
 */
export function DrawerPopup({
  portalProps,
  className,
  ...props
}: DrawerPopupProps) {
  return (
    <BaseDrawer.Portal {...portalProps}>
      <BaseDrawer.Backdrop
        className={[
          "fixed inset-0 z-(--z-overlay) bg-overlay backdrop-blur-xs",
          // Fades out as the drawer is swiped away.
          "opacity-[calc(1-var(--drawer-swipe-progress,0))] transition-opacity duration-300 motion-reduce:transition-none",
          "data-swiping:duration-0 data-starting-style:opacity-0 data-ending-style:opacity-0",
        ].join(" ")}
      />
      <BaseDrawer.Viewport className="fixed inset-0 z-(--z-overlay) flex has-data-[swipe-direction=down]:items-end has-data-[swipe-direction=right]:justify-end">
        <BaseDrawer.Popup
          className={withBase(
            cn(
              panelClassName,
              "h-full w-[min(21.25rem,calc(100vw-3rem))] overflow-y-auto overscroll-contain shadow-popover outline-none",
              "data-[swipe-direction=left]:border-r data-[swipe-direction=right]:border-l",
              // Follows the finger while swiping, then slides the rest of the
              // way, faster after a harder flick.
              "[transform:translateX(var(--drawer-swipe-movement-x,0))] transition-transform duration-300 ease-out-quart motion-reduce:transition-none",
              "data-swiping:duration-0 data-swiping:select-none data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*300ms)]",
              // A sheet: full width, as tall as its content up to 85% of the
              // screen, with a handle to show it can be dragged down.
              "data-[swipe-direction=down]:h-auto data-[swipe-direction=down]:max-h-[85dvh] data-[swipe-direction=down]:w-full data-[swipe-direction=down]:rounded-t-xl data-[swipe-direction=down]:border-t",
              "data-[swipe-direction=down]:[transform:translateY(var(--drawer-swipe-movement-y,0))]",
              "data-[swipe-direction=down]:before:mx-auto data-[swipe-direction=down]:before:-mt-2 data-[swipe-direction=down]:before:h-1 data-[swipe-direction=down]:before:w-10 data-[swipe-direction=down]:before:shrink-0 data-[swipe-direction=down]:before:rounded-full data-[swipe-direction=down]:before:bg-neutral-6 data-[swipe-direction=down]:before:content-['']",
              "data-[swipe-direction=down]:data-starting-style:[transform:translateY(100%)] data-[swipe-direction=down]:data-ending-style:[transform:translateY(100%)]",
              "data-[swipe-direction=left]:data-starting-style:[transform:translateX(-100%)] data-[swipe-direction=left]:data-ending-style:[transform:translateX(-100%)]",
              "data-[swipe-direction=right]:data-starting-style:[transform:translateX(100%)] data-[swipe-direction=right]:data-ending-style:[transform:translateX(100%)]",
            ),
            className,
          )}
          {...props}
        />
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

/** The × that closes an off-canvas drawer, labelled "Close" by default. */
export function DrawerCloseButton({
  children,
  "aria-label": label = "Close",
  ...props
}: BaseDrawer.Close.Props) {
  return (
    <BaseDrawer.Close
      aria-label={label}
      render={<Button intent="tertiary" size="sm" iconOnly />}
      {...props}
    >
      {children ?? <XIcon />}
    </BaseDrawer.Close>
  );
}

/** The drawer in the page flow, for a sidebar that's always shown. */
export function DrawerPanel({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: { ...props, className: cn(panelClassName, "border-r", className) },
  });
}

/**
 * A `<nav>` holding the Sections. Takes the drawer's spare height and scrolls
 * when they don't fit. Name it with an `aria-label` if the page has more than
 * one nav.
 */
export function DrawerNav({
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
      // The negative margin gives focus outlines room inside the scroller.
      className: cn(
        "-m-1 flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-1",
        className,
      ),
    },
  });
}

export interface DrawerSectionProps extends Omit<
  useRender.ComponentProps<"div">,
  "title"
> {
  /** The small uppercase heading above the items. Also names the group. */
  title?: ReactNode;
}

export function DrawerSection({
  title,
  render,
  ref,
  className,
  children,
  ...props
}: DrawerSectionProps) {
  const titleId = useId();
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      role: "group",
      "aria-labelledby": title != null ? titleId : undefined,
      ...props,
      className: cn("flex flex-col gap-2", className),
      children: (
        <>
          {title != null && (
            <span
              id={titleId}
              className="text-label text-foreground-subtle uppercase"
            >
              {title}
            </span>
          )}
          {children}
        </>
      ),
    },
  });
}

export interface DrawerItemProps extends useRender.ComponentProps<"a"> {
  /** The current page. Also sets `aria-current="page"`. */
  active?: boolean;
}

/**
 * A link. Pass a router link through `render`, e.g.
 * `render={<Link to="/" />}`, or a button with `render={<button />}`.
 */
export function DrawerItem({
  active = false,
  render,
  ref,
  className,
  ...props
}: DrawerItemProps) {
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
          "text-body-300 font-medium text-foreground no-underline transition-colors duration-150",
          "hover:bg-neutral-3 data-active:bg-primary-3 data-active:text-primary-11 data-active:hover:bg-primary-4",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
          "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        ],
        className,
      ),
    },
  });
}

/** A centered row, typically of icon buttons. */
export function DrawerFooter({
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
      className: cn("flex items-center justify-center gap-2", className),
    },
  });
}

/** A footer set off by a rule, for an action such as "Exit dashboard". */
export function DrawerActionFooter({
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
      className: cn("flex flex-col border-t border-border pt-2", className),
    },
  });
}

export const Drawer = {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  Popup: DrawerPopup,
  Close: DrawerClose,
  CloseButton: DrawerCloseButton,
  Panel: DrawerPanel,
  Nav: DrawerNav,
  Section: DrawerSection,
  Item: DrawerItem,
  Footer: DrawerFooter,
  ActionFooter: DrawerActionFooter,
};
