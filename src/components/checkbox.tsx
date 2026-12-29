import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { withBase } from "../utils/cn";

export function Checkbox({ className, ...props }: BaseCheckbox.Root.Props) {
  return (
    <BaseCheckbox.Root
      className={withBase(
        [
          "inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-xs",
          "border border-neutral-7 bg-surface text-foreground transition-colors duration-150",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-9",
          // Checked and hover styles are scoped to enabled checkboxes, so a
          // disabled one looks the same whatever its state.
          "hover:not-data-disabled:border-neutral-8",
          "not-data-disabled:data-checked:border-primary-9 not-data-disabled:data-checked:bg-primary-9",
          "hover:not-data-disabled:data-checked:border-primary-10 hover:not-data-disabled:data-checked:bg-primary-10",
          "not-data-disabled:data-indeterminate:border-primary-9 not-data-disabled:data-indeterminate:bg-primary-9",
          "hover:not-data-disabled:data-indeterminate:border-primary-10 hover:not-data-disabled:data-indeterminate:bg-primary-10",
          "data-disabled:cursor-not-allowed data-disabled:bg-neutral-4 data-disabled:text-neutral-10",
        ].join(" "),
        className,
      )}
      {...props}
    >
      <BaseCheckbox.Indicator className="flex">
        <svg
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="size-3"
        >
          <path
            className="in-data-indeterminate:hidden"
            d="M2 6.5 4.75 9 10 3"
          />
          <path className="not-in-data-indeterminate:hidden" d="M2.5 6h7" />
        </svg>
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
