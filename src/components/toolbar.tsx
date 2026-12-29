import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import { cva, type VariantProps } from "class-variance-authority";
import { cn, withBase } from "../utils/cn";

/*
 * A bar of controls that act on something else, such as the formatting
 * buttons above a textarea. It's Base UI's Toolbar: the bar is one Tab stop,
 * and arrow keys, Home and End move between its controls.
 */

export function ToolbarRoot({ className, ...props }: BaseToolbar.Root.Props) {
  return (
    <BaseToolbar.Root
      className={withBase(
        [
          "flex flex-wrap items-center gap-1 rounded-md border border-neutral-7 bg-neutral-3 p-1",
          "data-[orientation=vertical]:inline-flex data-[orientation=vertical]:flex-col",
        ].join(" "),
        className,
      )}
      {...props}
    />
  );
}

// The bar's own fill is neutral-3, a tertiary button's hover color, so the
// controls here hover a step higher.
const itemVariants = cva(
  [
    "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm whitespace-nowrap select-none",
    "text-body-200 font-semibold text-foreground no-underline transition-colors duration-150",
    "hover:not-data-disabled:bg-neutral-5 active:not-data-disabled:bg-neutral-4 data-popup-open:bg-neutral-5",
    // A pressed Toggle reads in the brand color, so it stands apart from a
    // hovered button.
    "data-pressed:bg-primary-4 data-pressed:text-primary-11 hover:not-data-disabled:data-pressed:bg-primary-5",
    "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
    // A disabled control stays in place, dimmed.
    "data-disabled:cursor-not-allowed data-disabled:opacity-40",
    "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      iconOnly: {
        true: "aspect-square",
        false: "px-3",
      },
    },
    defaultVariants: { iconOnly: false },
  },
);

type ItemVariants = VariantProps<typeof itemVariants>;

export interface ToolbarButtonProps
  extends BaseToolbar.Button.Props, ItemVariants {}

/**
 * A button. Give an `iconOnly` one an `aria-label`. To open a Menu or
 * Popover from the bar, render their Trigger as this:
 * `<Menu.Trigger render={<Toolbar.Button />}>`.
 */
export function ToolbarButton({
  iconOnly,
  className,
  ...props
}: ToolbarButtonProps) {
  return (
    <BaseToolbar.Button
      className={withBase(itemVariants({ iconOnly }), className)}
      {...props}
    />
  );
}

export interface ToolbarLinkProps
  extends BaseToolbar.Link.Props, ItemVariants {}

export function ToolbarLink({
  iconOnly,
  className,
  ...props
}: ToolbarLinkProps) {
  return (
    <BaseToolbar.Link
      className={withBase(itemVariants({ iconOnly }), className)}
      {...props}
    />
  );
}

export interface ToolbarToggleProps
  extends
    Pick<
      BaseToggle.Props,
      "value" | "pressed" | "defaultPressed" | "onPressedChange"
    >,
    Omit<BaseToolbar.Button.Props, "value">,
    ItemVariants {}

/**
 * A button that stays pressed, such as Bold. Put several in a ToggleGroup
 * to make them exclusive, giving each a `value`.
 */
export function ToolbarToggle({
  value,
  pressed,
  defaultPressed,
  onPressedChange,
  iconOnly,
  className,
  ...props
}: ToolbarToggleProps) {
  return (
    <BaseToolbar.Button
      render={
        <BaseToggle
          value={value}
          pressed={pressed}
          defaultPressed={defaultPressed}
          onPressedChange={onPressedChange}
        />
      }
      className={withBase(itemVariants({ iconOnly }), className)}
      {...props}
    />
  );
}

/** Sets related controls apart. */
export function ToolbarGroup({ className, ...props }: BaseToolbar.Group.Props) {
  return (
    <BaseToolbar.Group
      className={withBase(
        "flex items-center gap-1 data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    />
  );
}

/** A rule between groups, across the bar and inset from its ends. */
export function ToolbarSeparator({
  className,
  ...props
}: BaseToolbar.Separator.Props) {
  return (
    <BaseToolbar.Separator
      className={withBase(
        cn(
          "m-1 shrink-0 self-stretch bg-border",
          "data-[orientation=vertical]:w-px",
          "data-[orientation=horizontal]:h-px",
        ),
        className,
      )}
      {...props}
    />
  );
}

export const Toolbar = {
  Root: ToolbarRoot,
  Button: ToolbarButton,
  Toggle: ToolbarToggle,
  Link: ToolbarLink,
  Group: ToolbarGroup,
  Separator: ToolbarSeparator,
};
