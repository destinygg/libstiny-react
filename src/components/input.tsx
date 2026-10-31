import { Input as BaseInput } from "@base-ui/react/input";
import { withBase } from "../utils/cn";

export function Input({ className, ...props }: BaseInput.Props) {
  return (
    <BaseInput
      className={withBase(
        [
          "h-10 w-full min-w-0 rounded-md border border-neutral-7 bg-surface px-3",
          "text-body-300 text-foreground placeholder:text-foreground-subtle",
          "transition-colors duration-150 outline-none",
          "hover:not-data-disabled:not-data-invalid:border-neutral-8 focus:not-data-invalid:border-primary-9",
          "data-invalid:border-danger-9",
          "data-disabled:cursor-not-allowed data-disabled:bg-neutral-4 data-disabled:opacity-70",
          // Stop Chrome's autofill from painting its own light background.
          "autofill:shadow-[inset_0_0_0_2rem_var(--color-surface)] autofill:[-webkit-text-fill-color:var(--color-foreground)]",
        ].join(" "),
        className,
      )}
      {...props}
    />
  );
}
