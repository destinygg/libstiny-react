import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";

export const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border font-semibold whitespace-nowrap [&_svg]:shrink-0",
  {
    variants: {
      intent: {
        primary: "border-primary-6 bg-primary-3 text-primary-11",
        accent: "border-accent-6 bg-accent-3 text-accent-11",
        success: "border-success-6 bg-success-3 text-success-11",
        danger: "border-danger-6 bg-danger-3 text-danger-11",
        neutral: "border-neutral-6 bg-neutral-3 text-neutral-11",
      },
      // A dot before the text, for a status such as "Live" or "Online".
      dot: {
        true: "before:size-1.5 before:shrink-0 before:rounded-full before:bg-current before:content-['']",
      },
      size: {
        // For counts beside nav items and tab labels.
        sm: "h-5 min-w-5 gap-1 px-1.5 text-[0.6875rem] leading-none [&_svg:not([class*='size-'])]:size-3",
        md: "h-6 gap-2 px-3 text-body-100 [&_svg:not([class*='size-'])]:size-3.5",
      },
    },
    defaultVariants: {
      intent: "primary",
      size: "md",
    },
  },
);

export interface BadgeProps
  extends
    useRender.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

export function Badge({
  intent,
  size,
  dot,
  render,
  ref,
  className,
  ...props
}: BadgeProps) {
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      ...props,
      className: cn(badgeVariants({ intent, size, dot }), className),
    },
  });
}
