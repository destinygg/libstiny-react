import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn, withBase } from "../utils/cn";
import { XIcon } from "../utils/icons";
import { popupSurfaceClassName, positionerClassName } from "../utils/popup";

export const PopoverRoot = BasePopover.Root;
export const PopoverTrigger = BasePopover.Trigger;
export const PopoverClose = BasePopover.Close;

export interface PopoverPopupProps
  extends
    BasePopover.Popup.Props,
    Pick<
      BasePopover.Positioner.Props,
      "side" | "align" | "sideOffset" | "alignOffset"
    > {
  /** Draws an arrow pointing at the trigger. Defaults to `true`. */
  arrow?: boolean;
  /** Props for the portal, such as `container` or `keepMounted`. */
  portalProps?: BasePopover.Portal.Props;
  /** Props for the positioner, such as `collisionPadding`. */
  positionerProps?: BasePopover.Positioner.Props;
}

/**
 * The popover, rendered into a portal and positioned against its trigger.
 * Opens below by default and flips when there isn't room; the arrow follows.
 */
export function PopoverPopup({
  side = "bottom",
  align = "center",
  sideOffset = 10,
  alignOffset,
  arrow = true,
  portalProps,
  positionerProps,
  className,
  children,
  ...props
}: PopoverPopupProps) {
  return (
    <BasePopover.Portal {...portalProps}>
      <BasePopover.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        {...positionerProps}
        className={withBase(positionerClassName, positionerProps?.className)}
      >
        <BasePopover.Popup
          className={withBase(
            cn(
              popupSurfaceClassName,
              "group/popover relative flex w-max max-w-[min(20rem,var(--available-width))] flex-col gap-3 p-4",
              "text-body-200 font-medium text-foreground-muted",
            ),
            className,
          )}
          {...props}
        >
          {arrow && (
            <BasePopover.Arrow
              className={[
                // A square turned 45°, clipped to the half outside the popup.
                // Its fill covers the popup's border where they meet.
                "block h-2 w-4 overflow-clip",
                "before:absolute before:bottom-0 before:left-1/2 before:size-[calc(0.5rem*sqrt(2))] before:border before:border-border before:bg-surface before:content-['']",
                "before:[transform:translate(-50%,50%)_rotate(45deg)]",
                // Base UI offsets the arrow from the popup's outer edge, but
                // it's positioned from inside the 1px border: shift it back.
                "data-[side=bottom]:-translate-x-px data-[side=top]:-translate-x-px data-[side=left]:-translate-y-px data-[side=right]:-translate-y-px",
                "data-[side=bottom]:-top-2",
                "data-[side=top]:-bottom-2 data-[side=top]:rotate-180",
                "data-[side=left]:-right-3 data-[side=left]:rotate-90",
                "data-[side=right]:-left-3 data-[side=right]:-rotate-90",
              ].join(" ")}
            />
          )}
          {children}
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

export function PopoverTitle({ className, ...props }: BasePopover.Title.Props) {
  return (
    <BasePopover.Title
      className={withBase(
        // Leaves room for a CloseButton in the corner.
        "m-0 text-body-300 font-semibold text-foreground group-has-data-popover-close/popover:pr-6",
        className,
      )}
      {...props}
    />
  );
}

export function PopoverDescription({
  className,
  ...props
}: BasePopover.Description.Props) {
  return (
    <BasePopover.Description
      className={withBase("m-0", className)}
      {...props}
    />
  );
}

/**
 * The × in the popover's top corner. Labelled "Close" unless given an
 * `aria-label`; pass `children` to replace the icon.
 */
export function PopoverCloseButton({
  className,
  children,
  "aria-label": label = "Close",
  ...props
}: BasePopover.Close.Props) {
  return (
    <BasePopover.Close
      aria-label={label}
      data-popover-close=""
      className={withBase(
        [
          "absolute top-3 right-3 flex size-6 cursor-pointer items-center justify-center rounded-xs",
          "text-foreground-subtle transition-colors duration-150 hover:text-foreground",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
          "[&_svg:not([class*='size-'])]:size-4",
        ].join(" "),
        className,
      )}
      {...props}
    >
      {children ?? <XIcon />}
    </BasePopover.Close>
  );
}

export const Popover = {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Popup: PopoverPopup,
  Title: PopoverTitle,
  Description: PopoverDescription,
  Close: PopoverClose,
  CloseButton: PopoverCloseButton,
};
