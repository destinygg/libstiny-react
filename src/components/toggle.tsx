import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { cva, type VariantProps } from "class-variance-authority";
import { withBase } from "../utils/cn";

/*
 * A button that stays pressed, such as Bold, or a row of them where one or
 * several can be on. Pressed reads in the brand color, as an active nav
 * item does. In a Toolbar, use Toolbar.Toggle instead.
 */

const toggleVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md whitespace-nowrap select-none",
    "text-body-200 font-semibold text-foreground-muted transition-colors duration-150",
    "hover:not-data-disabled:bg-neutral-3 hover:not-data-disabled:text-foreground",
    "data-pressed:bg-primary-3 data-pressed:text-primary-11 hover:not-data-disabled:data-pressed:bg-primary-4 hover:not-data-disabled:data-pressed:text-primary-11",
    "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-9",
    "data-disabled:cursor-not-allowed data-disabled:opacity-40",
    "[&_svg]:shrink-0",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-3 [&_svg:not([class*='size-'])]:size-4",
        md: "h-10 px-4 [&_svg:not([class*='size-'])]:size-5",
      },
      iconOnly: {
        true: "aspect-square px-0",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export interface ToggleProps
  extends BaseToggle.Props, VariantProps<typeof toggleVariants> {}

/** Give an `iconOnly` toggle an `aria-label`. */
export function Toggle({ size, iconOnly, className, ...props }: ToggleProps) {
  return (
    <BaseToggle
      className={withBase(toggleVariants({ size, iconOnly }), className)}
      {...props}
    />
  );
}

/**
 * A row of Toggles. One can be pressed at a time unless `multiple`; arrow
 * keys move between them. Name it with an `aria-label`.
 */
export function ToggleGroup({ className, ...props }: BaseToggleGroup.Props) {
  return (
    <BaseToggleGroup
      className={withBase(
        "flex items-center gap-1 data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    />
  );
}
