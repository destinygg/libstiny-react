import { Button as BaseButton } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { Children, type ReactNode } from "react";
import { withBase } from "../utils/cn";
import { Spinner } from "./spinner";

export const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none",
    "rounded-md text-body-200 font-semibold transition-colors duration-150",
    "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-9",
    "[&_svg]:shrink-0",
    // A loading button is disabled too, but keeps its intent's colors.
    "data-disabled:not-data-loading:cursor-not-allowed data-disabled:not-data-loading:bg-neutral-3 data-disabled:not-data-loading:text-neutral-10 data-disabled:not-data-loading:inset-ring data-disabled:not-data-loading:inset-ring-neutral-6",
    "data-loading:cursor-progress",
  ],
  {
    variants: {
      intent: {
        primary:
          "bg-primary-9 text-white hover:not-data-disabled:bg-primary-10 active:not-data-disabled:bg-primary-8",
        secondary:
          "bg-neutral-2 text-neutral-12 inset-ring inset-ring-neutral-7 hover:not-data-disabled:bg-neutral-3 hover:not-data-disabled:inset-ring-neutral-8 active:not-data-disabled:bg-neutral-1",
        // Disabled, it stays unfilled: a fill would make it look heavier than
        // when it's enabled.
        tertiary:
          "text-neutral-12 hover:not-data-disabled:bg-neutral-3 active:not-data-disabled:bg-neutral-2 data-disabled:not-data-loading:bg-transparent data-disabled:not-data-loading:inset-ring-0",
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
        // Icon-only below 640px: the text stays as the name, visually hidden.
        mobile:
          "max-sm:aspect-square max-sm:px-0 max-sm:[&_[data-button-label]]:sr-only",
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
  extends BaseButton.Props, VariantProps<typeof buttonVariants> {
  /**
   * Shows a spinner in place of the content and ignores clicks, keeping the
   * button's size and focus. The content stays as the accessible name.
   */
  loading?: boolean;
}

// Wraps bare text so `iconOnly="mobile"` can hide it while keeping it as
// the button's name.
function labelText(children: ReactNode) {
  return Children.map(children, (child) =>
    typeof child === "string" || typeof child === "number" ? (
      <span data-button-label="">{child}</span>
    ) : (
      child
    ),
  );
}

export function Button({
  intent,
  size,
  iconOnly,
  fullWidth,
  loading = false,
  disabled,
  focusableWhenDisabled,
  className,
  children: content,
  ...props
}: ButtonProps) {
  const children = iconOnly === "mobile" ? labelText(content) : content;
  return (
    <BaseButton
      className={withBase(
        buttonVariants({ intent, size, iconOnly, fullWidth }),
        className,
      )}
      disabled={disabled || loading}
      // Keyboard users who pressed the button keep their place while it loads.
      focusableWhenDisabled={focusableWhenDisabled ?? loading}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
      {...props}
    >
      {loading ? (
        <>
          {/* Transparent rather than hidden, so the content still sets the
              width and names the button. */}
          <span className="flex items-center gap-[inherit] opacity-0">
            {children}
          </span>
          <Spinner className="absolute" />
        </>
      ) : (
        children
      )}
    </BaseButton>
  );
}
