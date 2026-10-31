import { Button as BaseButton } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { withBase } from "../utils/cn";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none",
    "rounded-md text-body-200 font-semibold transition-colors duration-150",
    "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-9",
    "[&_svg]:shrink-0",
    "data-disabled:cursor-not-allowed data-disabled:bg-neutral-3 data-disabled:text-neutral-10 data-disabled:inset-ring data-disabled:inset-ring-neutral-6",
  ],
  {
    variants: {
      intent: {
        primary:
          "bg-primary-9 text-white hover:not-data-disabled:bg-primary-10 active:not-data-disabled:bg-primary-8",
        secondary:
          "bg-neutral-2 text-neutral-12 inset-ring inset-ring-neutral-7 hover:not-data-disabled:bg-neutral-3 hover:not-data-disabled:inset-ring-neutral-8 active:not-data-disabled:bg-neutral-1",
        tertiary:
          "text-neutral-12 hover:not-data-disabled:bg-neutral-3 active:not-data-disabled:bg-neutral-2",
        danger:
          "bg-danger-9 text-white hover:not-data-disabled:bg-danger-10 active:not-data-disabled:bg-danger-8",
      },
      size: {
        sm: "h-8 gap-2 px-3 [&_svg:not([class*='size-'])]:size-4",
        md: "h-10 gap-2 px-4 [&_svg:not([class*='size-'])]:size-5",
        lg: "h-12 gap-4 px-6 text-body-300 [&_svg:not([class*='size-'])]:size-6",
      },
      iconOnly: {
        true: "aspect-square px-0",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    defaultVariants: {
      intent: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends BaseButton.Props, VariantProps<typeof buttonVariants> {}

export function Button({
  intent,
  size,
  iconOnly,
  fullWidth,
  className,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      className={withBase(
        buttonVariants({ intent, size, iconOnly, fullWidth }),
        className,
      )}
      {...props}
    />
  );
}
