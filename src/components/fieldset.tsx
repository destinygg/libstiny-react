import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import { withBase } from "../utils/cn";

/**
 * Groups related controls under a legend. To label a RadioGroup, render one
 * as the other: `<Fieldset.Root render={<RadioGroup />}>`. Both set their own
 * flex layout, so for another layout, such as a grid of Choiceboxes, wrap
 * the options in an element of their own rather than restyling the Root.
 */
export function FieldsetRoot({ className, ...props }: BaseFieldset.Root.Props) {
  return (
    <BaseFieldset.Root
      className={withBase(
        "m-0 flex min-w-0 flex-col gap-3 border-0 p-0",
        className,
      )}
      {...props}
    />
  );
}

export function FieldsetLegend({
  className,
  ...props
}: BaseFieldset.Legend.Props) {
  return (
    <BaseFieldset.Legend
      className={withBase(
        "p-0 text-body-200 font-semibold text-foreground data-disabled:text-foreground-subtle",
        className,
      )}
      {...props}
    />
  );
}

export const Fieldset = {
  Root: FieldsetRoot,
  Legend: FieldsetLegend,
};
