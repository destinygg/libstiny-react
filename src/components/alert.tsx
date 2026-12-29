import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../utils/cn";
import { XIcon } from "../utils/icons";

/*
 * A compact notice in the page flow, for a message about the page or the
 * account: "Your subscription ends in 3 days". For short-lived feedback, use
 * a toast.
 *
 * It has no role by default. Give it `role="status"` to announce it when it
 * appears, or `role="alert"` if it's urgent.
 */

const alertVariants = cva(
  [
    "flex items-center gap-3 rounded-md border px-4 py-3 [--title:currentColor]",
    // An icon sits level with the title's first line, like the close button.
    "[&>svg]:mt-0.5 [&>svg]:shrink-0 [&>svg]:self-start [&>svg:not([class*='size-'])]:size-5",
  ],
  {
    variants: {
      intent: {
        neutral:
          "border-neutral-6 bg-neutral-3 text-foreground-muted [--title:var(--color-foreground)]",
        primary: "border-primary-6 bg-primary-3 text-primary-11",
        success: "border-success-6 bg-success-3 text-success-11",
        danger: "border-danger-6 bg-danger-3 text-danger-11",
      },
    },
    defaultVariants: { intent: "neutral" },
  },
);

export interface AlertRootProps
  extends useRender.ComponentProps<"div">, VariantProps<typeof alertVariants> {}

export function AlertRoot({
  intent,
  render,
  ref,
  className,
  ...props
}: AlertRootProps) {
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: { ...props, className: cn(alertVariants({ intent }), className) },
  });
}

/** Holds the Title and Description, and takes the spare width. */
export function AlertContent({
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
      className: cn("flex min-w-0 flex-1 flex-col gap-1", className),
    },
  });
}

/** A `<p>` by default; render a heading if it suits the page outline. */
export function AlertTitle({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"p">) {
  return useRender({
    defaultTagName: "p",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        "m-0 text-body-300 font-semibold text-(--title)",
        className,
      ),
    },
  });
}

export function AlertDescription({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"p">) {
  return useRender({
    defaultTagName: "p",
    render,
    ref,
    props: {
      ...props,
      className: cn("m-0 text-body-200", className),
    },
  });
}

/** Buttons at the end of the alert. Small ones (`size="sm"`) fit best. */
export function AlertActions({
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
      className: cn("flex shrink-0 items-center gap-2", className),
    },
  });
}

/**
 * An × at the end that dismisses the alert. Labelled "Dismiss" unless given
 * an `aria-label`; removing the alert is up to you, in `onClick`.
 */
export function AlertCloseButton({
  className,
  children,
  "aria-label": label = "Dismiss",
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        [
          "-m-1 flex size-8 shrink-0 cursor-pointer items-center justify-center self-start rounded-sm",
          "opacity-70 transition-opacity duration-150 hover:opacity-100",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
          "[&_svg:not([class*='size-'])]:size-5",
        ],
        className,
      )}
      {...props}
    >
      {children ?? <XIcon />}
    </button>
  );
}

export const Alert = {
  Root: AlertRoot,
  Content: AlertContent,
  Title: AlertTitle,
  Description: AlertDescription,
  Actions: AlertActions,
  CloseButton: AlertCloseButton,
};
