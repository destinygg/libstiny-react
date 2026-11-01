import { Select as BaseSelect } from "@base-ui/react/select";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn, withBase } from "../utils/cn";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "../utils/icons";
import { labelClassName } from "../utils/label";
import { popupSurfaceClassName, positionerClassName } from "../utils/popup";

/*
 * Picks one value from a short list. The trigger looks like an Input; the
 * list is styled like a Menu and opens over the trigger with the chosen item
 * lined up on it, as native selects do on macOS. For long lists, where
 * typing to filter helps, a Combobox suits better.
 */

/**
 * Pass the options as `items`, e.g. `[{ value: "week", label: "This week" }]`,
 * so the trigger shows an option's label. Without them it shows the raw
 * value.
 */
export const SelectRoot = BaseSelect.Root;

/** A visible label. Without one, give the Trigger an `aria-label`. */
export function SelectLabel({ className, ...props }: BaseSelect.Label.Props) {
  return (
    <BaseSelect.Label
      className={withBase(labelClassName, className)}
      {...props}
    />
  );
}

const triggerVariants = cva(
  [
    "flex w-full min-w-40 cursor-pointer items-center justify-between gap-2 rounded-md border select-none",
    "border-neutral-7 bg-surface text-left text-foreground transition-colors duration-150",
    "hover:not-data-disabled:not-data-invalid:border-neutral-8",
    "data-popup-open:not-data-invalid:border-primary-9 focus-visible:not-data-invalid:border-primary-9",
    "outline-none data-invalid:border-danger-9",
    "data-disabled:cursor-not-allowed data-disabled:bg-neutral-4 data-disabled:opacity-70",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-2.5 text-body-200",
        md: "h-10 px-3 text-body-300",
        lg: "h-12 px-4 text-body-300",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export interface SelectTriggerProps
  extends
    Omit<BaseSelect.Trigger.Props, "children">,
    VariantProps<typeof triggerVariants> {
  /** Shown until a value is chosen. */
  placeholder?: ReactNode;
}

/** The field showing the chosen value, with a chevron. */
export function SelectTrigger({
  size,
  placeholder,
  className,
  ...props
}: SelectTriggerProps) {
  return (
    <BaseSelect.Trigger
      className={withBase(triggerVariants({ size }), className)}
      {...props}
    >
      <BaseSelect.Value
        placeholder={placeholder}
        className="truncate data-placeholder:text-foreground-subtle"
      />
      <BaseSelect.Icon className="flex text-foreground-subtle">
        <ChevronDownIcon className="size-4" />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

const scrollArrowClassName = [
  "flex h-6 w-full cursor-default items-center justify-center bg-surface text-foreground-subtle",
  // Covers the list's padding too, so it reads as the edge of the popup.
  "before:absolute before:left-0 before:h-full before:w-full before:content-['']",
].join(" ");

export interface SelectPopupProps
  extends
    BaseSelect.Popup.Props,
    Pick<
      BaseSelect.Positioner.Props,
      "side" | "align" | "sideOffset" | "alignOffset" | "alignItemWithTrigger"
    > {
  /** Props for the portal, such as `container`. */
  portalProps?: BaseSelect.Portal.Props;
  /** Props for the positioner, such as `collisionPadding`. */
  positionerProps?: BaseSelect.Positioner.Props;
}

/**
 * The list of Items. Opens over the trigger with the chosen item on it;
 * with `alignItemWithTrigger={false}`, or when opened by touch, it opens
 * below like a Menu.
 */
export function SelectPopup({
  side,
  align = "start",
  sideOffset = 8,
  alignOffset,
  alignItemWithTrigger,
  portalProps,
  positionerProps,
  className,
  children,
  ...props
}: SelectPopupProps) {
  return (
    <BaseSelect.Portal {...portalProps}>
      <BaseSelect.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        {...positionerProps}
        className={withBase(positionerClassName, positionerProps?.className)}
      >
        <BaseSelect.Popup
          className={withBase(
            cn(
              popupSurfaceClassName,
              "group/select relative min-w-(--anchor-width) overflow-hidden",
              // Over the trigger, Base UI shifts it left to line the text up,
              // by the list's 8px of padding more than the trigger has. It's
              // that much wider on each side, so it covers the trigger evenly.
              "data-[side=none]:min-w-[calc(var(--anchor-width)+1rem)]",
              // And it appears in place rather than growing.
              "data-[side=none]:data-starting-style:scale-100 data-[side=none]:data-starting-style:opacity-100 data-[side=none]:data-starting-style:transition-none",
            ),
            className,
          )}
          {...props}
        >
          <BaseSelect.ScrollUpArrow
            className={cn(scrollArrowClassName, "top-0 before:top-full")}
          >
            <ChevronUpIcon className="size-4" />
          </BaseSelect.ScrollUpArrow>
          <BaseSelect.List className="flex max-h-(--available-height) scroll-py-6 flex-col gap-1 overflow-y-auto p-2 outline-none">
            {children}
          </BaseSelect.List>
          <BaseSelect.ScrollDownArrow
            className={cn(scrollArrowClassName, "bottom-0 before:bottom-full")}
          >
            <ChevronDownIcon className="size-4" />
          </BaseSelect.ScrollDownArrow>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

/** An option, with a check at the end while it's chosen. */
export function SelectItem({
  className,
  children,
  ...props
}: BaseSelect.Item.Props) {
  return (
    <BaseSelect.Item
      className={withBase(
        [
          "flex h-10 shrink-0 cursor-pointer items-center gap-3 rounded-md px-3 select-none",
          // The trigger's text size, so the chosen item doesn't change size when
          // the list opens over it.
          "text-body-300 font-medium text-foreground-muted outline-none transition-colors duration-150",
          "data-highlighted:bg-neutral-3 data-highlighted:text-foreground data-selected:text-foreground",
          "data-disabled:cursor-not-allowed data-disabled:text-foreground-subtle",
          "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        ].join(" "),
        className,
      )}
      {...props}
    >
      <BaseSelect.ItemText className="min-w-0 flex-1 truncate">
        {children}
      </BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="flex text-primary-11">
        <CheckIcon className="size-4" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

export function SelectGroup({ className, ...props }: BaseSelect.Group.Props) {
  return (
    <BaseSelect.Group
      className={withBase("flex flex-col gap-1", className)}
      {...props}
    />
  );
}

export function SelectGroupLabel({
  className,
  ...props
}: BaseSelect.GroupLabel.Props) {
  return (
    <BaseSelect.GroupLabel
      className={withBase(
        "px-3 pt-2 pb-1 text-label text-foreground-subtle uppercase select-none",
        className,
      )}
      {...props}
    />
  );
}

export function SelectSeparator({
  className,
  ...props
}: BaseSelect.Separator.Props) {
  return (
    <BaseSelect.Separator
      className={withBase("my-1 h-px shrink-0 bg-border", className)}
      {...props}
    />
  );
}

export const Select = {
  Root: SelectRoot,
  Label: SelectLabel,
  Trigger: SelectTrigger,
  Popup: SelectPopup,
  Item: SelectItem,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Separator: SelectSeparator,
};
