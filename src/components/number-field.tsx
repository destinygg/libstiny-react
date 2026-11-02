import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { cva, type VariantProps } from "class-variance-authority";
import { cn, withBase } from "../utils/cn";
import { MinusIcon, PlusIcon } from "../utils/icons";

const groupVariants = cva(
  [
    "flex w-full min-w-0 items-stretch overflow-hidden rounded-md border border-neutral-7 bg-surface transition-colors duration-150",
    "hover:not-data-disabled:not-data-invalid:not-has-[input:focus]:border-neutral-8",
    "has-[input:focus]:not-data-invalid:border-primary-9 data-invalid:border-danger-9",
    "data-disabled:cursor-not-allowed data-disabled:bg-neutral-4 data-disabled:opacity-70",
  ],
  {
    variants: {
      size: {
        sm: "h-8 text-body-200 [&_button]:w-8",
        md: "h-10 text-body-300 [&_button]:w-10",
        lg: "h-12 text-body-300 [&_button]:w-12",
      },
    },
    defaultVariants: { size: "md" },
  },
);

const stepperClassName = [
  "flex shrink-0 cursor-pointer items-center justify-center text-foreground-muted transition-colors duration-150",
  "hover:not-data-disabled:bg-neutral-3 hover:not-data-disabled:text-foreground",
  "data-disabled:cursor-not-allowed data-disabled:text-foreground-subtle",
  "[&_svg]:size-4",
].join(" ");

export interface NumberFieldProps
  extends BaseNumberField.Root.Props, VariantProps<typeof groupVariants> {
  /** Props for the text input, such as `placeholder`. */
  inputProps?: BaseNumberField.Input.Props;
}

/**
 * A number input with − and + buttons. Arrow keys step by `step`, with
 * Shift by `largeStep`. Label it with a Field.Label, or an `aria-label` in
 * `inputProps`.
 */
export function NumberField({
  size,
  inputProps,
  className,
  ...props
}: NumberFieldProps) {
  return (
    <BaseNumberField.Root className={withBase("w-full", className)} {...props}>
      <BaseNumberField.Group className={groupVariants({ size })}>
        <BaseNumberField.Decrement
          aria-label="Decrease"
          className={cn(stepperClassName, "border-r border-neutral-7")}
        >
          <MinusIcon />
        </BaseNumberField.Decrement>
        <BaseNumberField.Input
          {...inputProps}
          className={withBase(
            "w-full min-w-0 flex-1 bg-transparent text-center text-foreground tabular-nums outline-none placeholder:text-foreground-subtle",
            inputProps?.className,
          )}
        />
        <BaseNumberField.Increment
          aria-label="Increase"
          className={cn(stepperClassName, "border-l border-neutral-7")}
        >
          <PlusIcon />
        </BaseNumberField.Increment>
      </BaseNumberField.Group>
    </BaseNumberField.Root>
  );
}
