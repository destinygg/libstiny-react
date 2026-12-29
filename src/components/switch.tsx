import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cva, type VariantProps } from "class-variance-authority";
import { withBase } from "../utils/cn";

const rootVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-1",
    "bg-neutral-3 transition-colors duration-150 hover:not-data-disabled:bg-neutral-4",
    "data-checked:bg-primary-9 hover:not-data-disabled:data-checked:bg-primary-10",
    "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-9",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ],
  {
    variants: {
      size: {
        sm: "h-5 w-8",
        md: "h-8 w-14",
      },
    },
    defaultVariants: { size: "md" },
  },
);

const thumbVariants = cva(
  "rounded-full bg-neutral-12 transition-transform duration-200 ease-in-out-quart motion-reduce:transition-none",
  {
    variants: {
      size: {
        sm: "size-3 data-checked:translate-x-3",
        md: "size-6 data-checked:translate-x-6",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export interface SwitchProps
  extends BaseSwitch.Root.Props, VariantProps<typeof rootVariants> {}

export function Switch({ size, className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root
      className={withBase(rootVariants({ size }), className)}
      {...props}
    >
      <BaseSwitch.Thumb className={thumbVariants({ size })} />
    </BaseSwitch.Root>
  );
}
