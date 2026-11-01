import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";

/*
 * A banner in the page flow, for a message about the page or the account:
 * "Your subscription ends in 3 days". For short-lived feedback, use a toast.
 *
 * It has no role by default. Give it `role="status"` to announce it when it
 * appears, or `role="alert"` if it's urgent.
 */

const alertVariants = cva(
  [
    "flex items-center gap-5 rounded-lg border p-5 [--title:currentColor]",
    "[&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-6",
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
        "m-0 text-body-500 font-semibold text-(--title)",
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
      className: cn("m-0 text-body-200 font-medium", className),
    },
  });
}

/** Buttons at the end of the banner. */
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

export const Alert = {
  Root: AlertRoot,
  Content: AlertContent,
  Title: AlertTitle,
  Description: AlertDescription,
  Actions: AlertActions,
};
