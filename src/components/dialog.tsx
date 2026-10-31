import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps } from "react";
import { cn, withBase } from "../utils/cn";

export const DialogRoot = BaseDialog.Root;
export const DialogTrigger = BaseDialog.Trigger;
export const DialogClose = BaseDialog.Close;

export interface DialogPopupProps extends BaseDialog.Popup.Props {
  /** Props for the portal, such as `container` or `keepMounted`. */
  portalProps?: BaseDialog.Portal.Props;
}

/**
 * The dialog window, rendered into a portal over a backdrop. The viewport
 * centres it and scrolls when it is taller than the screen.
 */
export function DialogPopup({
  portalProps,
  className,
  ...props
}: DialogPopupProps) {
  return (
    <BaseDialog.Portal {...portalProps}>
      <BaseDialog.Backdrop className="fixed inset-0 z-(--z-overlay) bg-overlay backdrop-blur-xs transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDialog.Viewport className="fixed inset-0 z-(--z-overlay) flex overflow-y-auto p-4 sm:p-8">
        <BaseDialog.Popup
          className={withBase(
            [
              "m-auto flex w-full max-w-2xl flex-col gap-10 rounded-xl border border-border bg-surface p-8 text-foreground shadow-popover",
              "outline-none transition-[opacity,scale] duration-200 ease-out-quart",
              "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
            ].join(" "),
            className,
          )}
          {...props}
        />
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1", className)} {...props} />;
}

export function DialogTitle({ className, ...props }: BaseDialog.Title.Props) {
  return (
    <BaseDialog.Title
      className={withBase(
        "m-0 font-display text-display-100 font-semibold text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: BaseDialog.Description.Props) {
  return (
    <BaseDialog.Description
      className={withBase(
        "m-0 text-body-300 font-semibold text-foreground-subtle",
        className,
      )}
      {...props}
    />
  );
}

export function DialogActions({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex justify-end gap-4", className)} {...props} />;
}

export const Dialog = {
  Root: DialogRoot,
  Trigger: DialogTrigger,
  Popup: DialogPopup,
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Actions: DialogActions,
  Close: DialogClose,
};
