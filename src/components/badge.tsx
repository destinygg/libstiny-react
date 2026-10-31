import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";

export const badgeVariants = cva(
  "inline-flex h-6 items-center justify-center gap-2 rounded-full border px-3 text-body-100 font-semibold whitespace-nowrap [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      intent: {
        primary: "border-primary-6 bg-primary-3 text-primary-11",
        accent: "border-accent-6 bg-accent-3 text-accent-11",
        success: "border-success-6 bg-success-3 text-success-11",
        danger: "border-danger-6 bg-danger-3 text-danger-11",
        neutral: "border-neutral-6 bg-neutral-3 text-neutral-11",
      },
    },
    defaultVariants: {
      intent: "primary",
    },
  },
);

export interface BadgeProps
  extends
    useRender.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

export function Badge({
  intent,
  render,
  ref,
  className,
  ...props
}: BadgeProps) {
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: { ...props, className: cn(badgeVariants({ intent }), className) },
  });
}
