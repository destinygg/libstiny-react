import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn, withBase } from "../utils/cn";
import { Button } from "./button";

export const DialogRoot = BaseDialog.Root;
export const DialogTrigger = BaseDialog.Trigger;
export const DialogClose = BaseDialog.Close;

const popupVariants = cva(
  [
    "group/dialog relative m-auto flex w-full flex-col gap-10 rounded-xl border border-border bg-surface p-8 text-foreground shadow-popover",
    "outline-none transition-[opacity,scale] duration-200 ease-out-quart motion-reduce:transition-none",
    "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
  ],
  {
    variants: {
      size: {
        sm: "max-w-md gap-8 p-6",
        md: "max-w-2xl",
        lg: "max-w-4xl",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export interface DialogPopupProps
  extends BaseDialog.Popup.Props, VariantProps<typeof popupVariants> {
  /** Props for the portal, such as `container` or `keepMounted`. */
  portalProps?: BaseDialog.Portal.Props;
}

/**
 * The dialog window, rendered into a portal over a backdrop. The viewport
 * centres it and scrolls when it is taller than the screen.
 */
export function DialogPopup({
  size = "md",
  portalProps,
  className,
  ...props
}: DialogPopupProps) {
  return (
    <BaseDialog.Portal {...portalProps}>
      <BaseDialog.Backdrop className="fixed inset-0 z-(--z-overlay) bg-overlay backdrop-blur-xs transition-opacity duration-200 motion-reduce:transition-none data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDialog.Viewport className="fixed inset-0 z-(--z-overlay) flex overflow-y-auto p-4 sm:p-8">
        <BaseDialog.Popup
          className={withBase(popupVariants({ size }), className)}
          data-size={size}
          {...props}
        />
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export function DialogHeader({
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
      className: cn(
        // Leaves room for a CloseButton in the corner.
        "flex flex-col gap-1 group-has-data-dialog-close/dialog:pr-10",
        className,
      ),
    },
  });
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

export function DialogActions({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: { ...props, className: cn("flex justify-end gap-4", className) },
  });
}

/**
 * The × in the popup's top corner. Labelled "Close" unless given an
 * `aria-label`; pass `children` to replace the icon.
 */
export function DialogCloseButton({
  className,
  children,
  "aria-label": label = "Close",
  ...props
}: BaseDialog.Close.Props) {
  return (
    <BaseDialog.Close
      aria-label={label}
      data-dialog-close=""
      render={<Button intent="tertiary" size="sm" iconOnly />}
      className={withBase(
        "absolute top-7 right-7 text-foreground-muted group-data-[size=sm]/dialog:top-5 group-data-[size=sm]/dialog:right-5",
        className,
      )}
      {...props}
    >
      {children ?? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      )}
    </BaseDialog.Close>
  );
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
  CloseButton: DialogCloseButton,
};
