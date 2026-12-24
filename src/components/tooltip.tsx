import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { cn, withBase } from "../utils/cn";
import { popupSurfaceClassName, positionerClassName } from "../utils/popup";

/*
 * A short visual label for a control, shown on hover and keyboard focus.
 * It isn't announced and doesn't show on touch, so the trigger still needs
 * its own name: an icon button keeps its `aria-label`, matching the tooltip.
 */

/**
 * Optional. Wrap a group of tooltips, such as a toolbar's, so moving from
 * one to the next opens it straight away.
 */
export const TooltipProvider = BaseTooltip.Provider;
export const TooltipRoot = BaseTooltip.Root;
/** Render the control as the trigger: `render={<Button iconOnly />}`. */
export const TooltipTrigger = BaseTooltip.Trigger;

export interface TooltipPopupProps
  extends
    BaseTooltip.Popup.Props,
    Pick<
      BaseTooltip.Positioner.Props,
      "side" | "align" | "sideOffset" | "alignOffset"
    > {
  /** Props for the portal, such as `container`. */
  portalProps?: BaseTooltip.Portal.Props;
  /** Props for the positioner, such as `collisionPadding`. */
  positionerProps?: BaseTooltip.Positioner.Props;
}

/** The label, above its trigger by default. */
export function TooltipPopup({
  side = "top",
  align = "center",
  sideOffset = 6,
  alignOffset,
  portalProps,
  positionerProps,
  className,
  ...props
}: TooltipPopupProps) {
  return (
    <BaseTooltip.Portal {...portalProps}>
      <BaseTooltip.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        {...positionerProps}
        className={withBase(positionerClassName, positionerProps?.className)}
      >
        <BaseTooltip.Popup
          className={withBase(
            cn(
              popupSurfaceClassName,
              // Black on white, so it stands apart from the dark page and the
              // popups around it.
              "rounded-sm border-0 bg-white px-2 py-1 text-body-100 font-medium text-black",
              // Opening from one tooltip to the next, or on focus, skips the
              // animation.
              "data-instant:transition-none",
            ),
            className,
          )}
          {...props}
        />
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
}

export const Tooltip = {
  Provider: TooltipProvider,
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Popup: TooltipPopup,
};
