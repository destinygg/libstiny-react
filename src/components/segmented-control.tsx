import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { cva, type VariantProps } from "class-variance-authority";
import { cn, withBase } from "../utils/cn";

export interface SegmentedControlRootProps extends BaseRadioGroup.Props {
  /** Stretches to its container, with the items sharing the width. */
  fullWidth?: boolean;
}

/**
 * A row of mutually exclusive options, such as a filter. It's a radio group:
 * arrow keys move the selection, and one item is always chosen once the
 * group has a value.
 */
export function SegmentedControlRoot({
  fullWidth = false,
  className,
  ...props
}: SegmentedControlRootProps) {
  return (
    <BaseRadioGroup
      data-full-width={fullWidth || undefined}
      className={withBase(
        cn(
          "h-10 items-center gap-0.5 rounded-md border border-border bg-neutral-2 p-0.75",
          fullWidth ? "flex w-full" : "inline-flex",
        ),
        className,
      )}
      {...props}
    />
  );
}

const itemVariants = cva(
  [
    "inline-flex h-full cursor-pointer items-center justify-center gap-1.75 px-3.25 select-none",
    // Nested inside the root's padding, so the corners stay concentric.
    "rounded-[calc(var(--radius-md)-0.1875rem)]",
    "text-body-200 font-semibold text-foreground-subtle transition-colors duration-150",
    "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
    "hover:not-data-disabled:text-foreground in-data-full-width:flex-1",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
    "[&_svg]:shrink-0 [&_svg]:text-neutral-9 [&_svg]:transition-colors [&_svg]:duration-150 [&_svg:not([class*='size-'])]:size-3.75",
    "hover:not-data-disabled:[&_svg]:text-foreground-subtle",
  ],
  {
    variants: {
      intent: {
        default:
          "data-checked:bg-neutral-4 data-checked:text-foreground data-checked:[&_svg]:text-foreground",
        // Reads in the brand color once chosen, e.g. for a "Winners" filter.
        accent:
          "data-checked:bg-primary-3 data-checked:text-primary-11 hover:not-data-disabled:data-checked:text-primary-11 data-checked:[&_svg]:text-primary-11 hover:not-data-disabled:data-checked:[&_svg]:text-primary-11",
      },
    },
    defaultVariants: { intent: "default" },
  },
);

export interface SegmentedControlItemProps
  extends BaseRadio.Root.Props, VariantProps<typeof itemVariants> {}

export function SegmentedControlItem({
  intent,
  className,
  ...props
}: SegmentedControlItemProps) {
  return (
    <BaseRadio.Root
      className={withBase(itemVariants({ intent }), className)}
      {...props}
    />
  );
}

export const SegmentedControl = {
  Root: SegmentedControlRoot,
  Item: SegmentedControlItem,
};
