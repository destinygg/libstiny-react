import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { cn, withBase } from "../utils/cn";
import { popupSurfaceClassName, positionerClassName } from "../utils/popup";

/*
 * A card that appears while hovering a link, such as a username, with a
 * preview of what it leads to. It's a visual extra for mouse users only:
 * it isn't announced or reachable by keyboard or touch, so everything in it
 * must also be on the linked page.
 */

export const PreviewCardRoot = BasePreviewCard.Root;
/** The link. Render a router link with `render`. */
export const PreviewCardTrigger = BasePreviewCard.Trigger;

export interface PreviewCardPopupProps
  extends
    BasePreviewCard.Popup.Props,
    Pick<
      BasePreviewCard.Positioner.Props,
      "side" | "align" | "sideOffset" | "alignOffset"
    > {
  /** Props for the portal, such as `container`. */
  portalProps?: BasePreviewCard.Portal.Props;
  /** Props for the positioner, such as `collisionPadding`. */
  positionerProps?: BasePreviewCard.Positioner.Props;
}

/** The card, below the link by default. */
export function PreviewCardPopup({
  side = "bottom",
  align = "start",
  sideOffset = 8,
  alignOffset,
  portalProps,
  positionerProps,
  className,
  ...props
}: PreviewCardPopupProps) {
  return (
    <BasePreviewCard.Portal {...portalProps}>
      <BasePreviewCard.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        {...positionerProps}
        className={withBase(positionerClassName, positionerProps?.className)}
      >
        <BasePreviewCard.Popup
          className={withBase(
            cn(
              popupSurfaceClassName,
              "flex w-max max-w-[min(20rem,var(--available-width))] flex-col gap-3 p-4 text-body-200 text-foreground-muted",
            ),
            className,
          )}
          {...props}
        />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}

export const PreviewCard = {
  Root: PreviewCardRoot,
  Trigger: PreviewCardTrigger,
  Popup: PreviewCardPopup,
};
