import { Menu as BaseMenu } from "@base-ui/react/menu";
import { cva, type VariantProps } from "class-variance-authority";
import { cn, withBase } from "../utils/cn";
import { CheckIcon, ChevronRightIcon } from "../utils/icons";
import { popupSurfaceClassName, positionerClassName } from "../utils/popup";

export const MenuRoot = BaseMenu.Root;
export const MenuTrigger = BaseMenu.Trigger;
export const MenuSubmenuRoot = BaseMenu.SubmenuRoot;

export interface MenuPopupProps
  extends
    BaseMenu.Popup.Props,
    Pick<
      BaseMenu.Positioner.Props,
      "side" | "align" | "sideOffset" | "alignOffset"
    > {
  /** Props for the portal, such as `container` or `keepMounted`. */
  portalProps?: BaseMenu.Portal.Props;
  /** Props for the positioner, such as `collisionPadding`. */
  positionerProps?: BaseMenu.Positioner.Props;
}

/**
 * The menu, rendered into a portal and positioned against its trigger. Opens
 * below, aligned to the trigger's start edge, and flips when there isn't room.
 */
export function MenuPopup({
  side,
  align = "start",
  sideOffset = 8,
  alignOffset,
  portalProps,
  positionerProps,
  className,
  ...props
}: MenuPopupProps) {
  return (
    <BaseMenu.Portal {...portalProps}>
      <BaseMenu.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        {...positionerProps}
        className={withBase(positionerClassName, positionerProps?.className)}
      >
        <BaseMenu.Popup
          className={withBase(
            cn(
              popupSurfaceClassName,
              "flex max-h-(--available-height) min-w-48 flex-col gap-1 overflow-y-auto p-2",
            ),
            className,
          )}
          {...props}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

/**
 * The popup for a submenu. Opens beside its trigger, with its first item level
 * with the trigger: the offset makes up for the popup's padding and border.
 */
export function MenuSubmenuPopup({
  align = "start",
  sideOffset = 12,
  alignOffset = -9,
  ...props
}: MenuPopupProps) {
  return (
    <MenuPopup
      align={align}
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      {...props}
    />
  );
}

export const menuItemVariants = cva(
  [
    "flex h-10 shrink-0 cursor-pointer items-center gap-3 rounded-md px-3 select-none",
    "text-body-200 font-medium no-underline outline-none transition-colors duration-150",
    // Disabled items stay reachable from the keyboard, as the ARIA menu
    // pattern asks, so they still show the highlight but keep their dim text.
    "data-disabled:cursor-not-allowed data-disabled:text-foreground-subtle data-disabled:data-highlighted:bg-neutral-3",
    "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  ],
  {
    variants: {
      intent: {
        default:
          "text-foreground-muted data-highlighted:bg-neutral-3 data-highlighted:not-data-disabled:text-foreground",
        // For destructive actions, such as "Delete" or "Ban".
        danger: "text-danger-11 data-highlighted:not-data-disabled:bg-danger-3",
      },
    },
    defaultVariants: { intent: "default" },
  },
);

type ItemVariants = VariantProps<typeof menuItemVariants>;

export interface MenuItemProps extends BaseMenu.Item.Props, ItemVariants {}

/** An action. Closes the menu when clicked, unless `closeOnClick={false}`. */
export function MenuItem({ intent, className, ...props }: MenuItemProps) {
  return (
    <BaseMenu.Item
      className={withBase(menuItemVariants({ intent }), className)}
      {...props}
    />
  );
}

export interface MenuLinkItemProps
  extends BaseMenu.LinkItem.Props, ItemVariants {}

/**
 * A link. Pass a router link through `render`, e.g.
 * `render={<Link to="/settings" />}`, and `closeOnClick` to close the menu for
 * client-side navigation.
 */
export function MenuLinkItem({
  intent,
  className,
  ...props
}: MenuLinkItemProps) {
  return (
    <BaseMenu.LinkItem
      className={withBase(menuItemVariants({ intent }), className)}
      {...props}
    />
  );
}

/** A toggle, with a check at the end while it's on. */
export function MenuCheckboxItem({
  className,
  children,
  ...props
}: BaseMenu.CheckboxItem.Props) {
  return (
    <BaseMenu.CheckboxItem
      className={withBase(menuItemVariants(), className)}
      {...props}
    >
      {children}
      <BaseMenu.CheckboxItemIndicator className="ml-auto flex text-primary-11">
        <CheckIcon className="size-4" />
      </BaseMenu.CheckboxItemIndicator>
    </BaseMenu.CheckboxItem>
  );
}

/** One choice in a `RadioGroup`, with a dot at the end while it's chosen. */
export function MenuRadioItem({
  className,
  children,
  ...props
}: BaseMenu.RadioItem.Props) {
  return (
    <BaseMenu.RadioItem
      className={withBase(menuItemVariants(), className)}
      {...props}
    >
      {children}
      <BaseMenu.RadioItemIndicator className="mr-1 ml-auto size-2 rounded-full bg-primary-11" />
    </BaseMenu.RadioItem>
  );
}

/** Opens a submenu, which goes in a `SubmenuPopup` after it. */
export function MenuSubmenuTrigger({
  className,
  children,
  ...props
}: BaseMenu.SubmenuTrigger.Props) {
  return (
    <BaseMenu.SubmenuTrigger
      className={withBase(
        cn(
          menuItemVariants(),
          "data-popup-open:bg-neutral-3 data-popup-open:text-foreground",
        ),
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-4" />
    </BaseMenu.SubmenuTrigger>
  );
}

export function MenuGroup({ className, ...props }: BaseMenu.Group.Props) {
  return (
    <BaseMenu.Group
      className={withBase("flex flex-col gap-1", className)}
      {...props}
    />
  );
}

export function MenuRadioGroup({
  className,
  ...props
}: BaseMenu.RadioGroup.Props) {
  return (
    <BaseMenu.RadioGroup
      className={withBase("flex flex-col gap-1", className)}
      {...props}
    />
  );
}

/** Names a `Group` or `RadioGroup`, which reads it out as the group's label. */
export function MenuGroupLabel({
  className,
  ...props
}: BaseMenu.GroupLabel.Props) {
  return (
    <BaseMenu.GroupLabel
      className={withBase(
        "px-3 pt-2 pb-1 text-label text-foreground-subtle uppercase select-none",
        className,
      )}
      {...props}
    />
  );
}

export function MenuSeparator({
  className,
  ...props
}: BaseMenu.Separator.Props) {
  return (
    <BaseMenu.Separator
      className={withBase("my-1 h-px shrink-0 bg-border", className)}
      {...props}
    />
  );
}

export const Menu = {
  Root: MenuRoot,
  Trigger: MenuTrigger,
  Popup: MenuPopup,
  Item: MenuItem,
  LinkItem: MenuLinkItem,
  CheckboxItem: MenuCheckboxItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Separator: MenuSeparator,
  SubmenuRoot: MenuSubmenuRoot,
  SubmenuTrigger: MenuSubmenuTrigger,
  SubmenuPopup: MenuSubmenuPopup,
};
