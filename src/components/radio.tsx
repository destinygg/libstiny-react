import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { withBase } from "../utils/cn";

/**
 * Holds a set of Radios, Choiceboxes or SegmentedControl items and their
 * value. Name it with `aria-labelledby`, or render it as a `Fieldset.Root`
 * with a `Fieldset.Legend`.
 */
export function RadioGroup({ className, ...props }: BaseRadioGroup.Props) {
  return (
    <BaseRadioGroup
      className={withBase("flex flex-col gap-3", className)}
      {...props}
    />
  );
}

/** A single radio. Wrap it and its text in a `Label` or `Field.Label`. */
export function Radio({ className, ...props }: BaseRadio.Root.Props) {
  return (
    <BaseRadio.Root
      className={withBase(
        [
          "inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full",
          "border border-neutral-7 bg-surface text-primary-9 transition-colors duration-150",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-9",
          // As with Checkbox, a disabled radio looks the same whatever its
          // state.
          "hover:not-data-disabled:border-neutral-8",
          "not-data-disabled:data-checked:border-primary-9",
          "hover:not-data-disabled:data-checked:border-primary-10 hover:not-data-disabled:data-checked:text-primary-10",
          "data-disabled:cursor-not-allowed data-disabled:bg-neutral-4 data-disabled:text-neutral-10",
        ].join(" "),
        className,
      )}
      {...props}
    >
      <BaseRadio.Indicator className="size-2.5 rounded-full bg-current transition-[scale] duration-150 ease-out-quart motion-reduce:transition-none data-starting-style:scale-0 data-ending-style:scale-0" />
    </BaseRadio.Root>
  );
}
