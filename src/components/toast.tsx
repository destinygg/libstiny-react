import { Toast as BaseToast } from "@base-ui/react/toast";
import type { ReactNode } from "react";
import { cn } from "../utils/cn";
import { XIcon } from "../utils/icons";
import { Button } from "./button";
import { Spinner } from "./spinner";

/*
 * Toasts stack in the bottom-right corner, or at the top center with
 * `position="top-center"`, with the newest in front and the ones behind
 * peeking out. Hovering or focusing the stack fans them out. Swipe one
 * toward the screen's edge, or right, to dismiss it.
 *
 * A toast's `type` picks its colors: "info", "success", "error", or
 * "loading" (with a spinner). Without one it's neutral. `promise()` sets
 * "loading", then "success" or "error", on its own.
 */

// Base UI sets these per toast. The stack is laid out from them:
// --toast-index counts back from the frontmost toast, --toast-offset-y is
// where the toast sits when the stack is fanned out, and the swipe vars
// follow the pointer. --sign is the way the stack grows: -1 up from the
// bottom, 1 down from the top. --title is the title's color: brighter than
// the text on a neutral toast, the same color on a colored one.
const rootClassName = [
  "[--gap:0.75rem] [--peek:0.75rem]",
  "[--scale:max(0,1-var(--toast-index)*0.1)] [--shrink:calc(1-var(--scale))]",
  "[--height:var(--toast-frontmost-height,var(--toast-height))]",
  "[--sign:-1] in-data-[position=top-center]:[--sign:1]",
  "[--offset-y:calc(var(--sign)*(var(--toast-offset-y)+var(--toast-index)*var(--gap))+var(--toast-swipe-movement-y))]",
  "absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom select-none",
  "in-data-[position=top-center]:top-0 in-data-[position=top-center]:bottom-auto in-data-[position=top-center]:origin-top",
  "rounded-md border border-neutral-6 bg-neutral-3 text-foreground-muted shadow-popover [--title:var(--color-foreground)]",
  "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-9",
  "data-[type=info]:border-primary-6 data-[type=info]:bg-primary-3 data-[type=info]:text-primary-11 data-[type=info]:[--title:currentColor]",
  "data-[type=success]:border-success-6 data-[type=success]:bg-success-3 data-[type=success]:text-success-11 data-[type=success]:[--title:currentColor]",
  "data-[type=error]:border-danger-6 data-[type=error]:bg-danger-3 data-[type=error]:text-danger-11 data-[type=error]:[--title:currentColor]",
  // Collapsed, every toast takes the frontmost one's height, and the ones
  // behind shrink and peek out beyond it.
  "h-(--height) data-expanded:h-(--toast-height)",
  "[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+var(--sign)*(var(--toast-index)*var(--peek)+var(--shrink)*var(--height))))_scale(var(--scale))]",
  "data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))]",
  "[transition:transform_500ms_var(--ease-out-quart),opacity_500ms,height_150ms] data-swiping:[transition:none]",
  "motion-reduce:[transition:opacity_200ms]",
  // Enters from the screen's edge, and leaves the way it was swiped, or
  // back to the edge when closed or timed out.
  "[--edge:calc(var(--sign)*-150%)]",
  "data-starting-style:[transform:translateY(var(--edge))]",
  "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(var(--edge))]",
  "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
  "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
  "data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))]",
  "data-ending-style:opacity-0 data-limited:opacity-0",
  // Bridges the gap to the next toast, so moving the pointer between them
  // keeps the stack fanned out.
  "after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
  "in-data-[position=top-center]:after:top-auto in-data-[position=top-center]:after:bottom-full",
].join(" ");

type ToastPosition = "bottom-right" | "top-center";

function ToastList({ position }: { position: ToastPosition }) {
  const { toasts } = BaseToast.useToastManager();
  return toasts.map((toast) => (
    <BaseToast.Root
      key={toast.id}
      toast={toast}
      swipeDirection={[position === "top-center" ? "up" : "down", "right"]}
      className={rootClassName}
    >
      <BaseToast.Content className="flex items-start gap-3 overflow-hidden p-4 not-has-[h2]:items-center transition-opacity duration-250 data-behind:opacity-0 data-expanded:opacity-100">
        {toast.type === "loading" && (
          // As tall as the title's first line, to center on it.
          <span className="flex h-7 shrink-0 items-center text-body-400">
            <Spinner />
          </span>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <BaseToast.Title className="m-0 text-body-400 font-semibold text-(--title)" />
          <BaseToast.Description className="m-0 text-body-200 font-medium" />
          {toast.actionProps && (
            <BaseToast.Action
              render={<Button intent="secondary" size="sm" />}
              className="mt-2 self-start"
            />
          )}
        </div>
        <BaseToast.Close
          aria-label="Close"
          className={[
            // Centered on the title's 28px first line. The margin is on both sides
            // so it stays centered in a toast without a title.
            "my-0.5 -mr-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-xs",
            "opacity-70 transition-opacity duration-150 hover:opacity-100",
            "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
          ].join(" ")}
        >
          <XIcon className="size-4" />
        </BaseToast.Close>
      </BaseToast.Content>
    </BaseToast.Root>
  ));
}

export interface ToastProviderProps extends BaseToast.Provider.Props {
  children?: ReactNode;
  /** Props for the portal, such as `container`. */
  portalProps?: BaseToast.Portal.Props;
  /**
   * Where the stack sits. "top-center" keeps toasts clear of a chat input
   * or other controls along the bottom. Defaults to "bottom-right".
   */
  position?: ToastPosition;
}

/**
 * Wrap the app in this once. It renders the toasts, and lets anything inside
 * add them with `useToastManager()`. To add toasts from outside React, pass
 * it a manager from `createToastManager()`.
 */
export function ToastProvider({
  children,
  portalProps,
  position = "bottom-right",
  ...props
}: ToastProviderProps) {
  return (
    <BaseToast.Provider {...props}>
      {children}
      <BaseToast.Portal {...portalProps}>
        <BaseToast.Viewport
          data-position={position}
          className={cn(
            "fixed z-(--z-toast) w-[calc(100vw-2rem)] outline-none sm:w-90",
            position === "top-center"
              ? "top-4 left-1/2 -translate-x-1/2 sm:top-8"
              : "right-4 bottom-4 sm:right-8 sm:bottom-8",
          )}
        >
          <ToastList position={position} />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

/** Adds, updates and closes toasts, and lists the open ones. */
export const useToastManager = BaseToast.useToastManager;

/** A manager for adding toasts from outside React. Pass it to the provider. */
export const createToastManager = BaseToast.createToastManager;
