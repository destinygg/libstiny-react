import { useRender } from "@base-ui/react/use-render";
import { cn } from "../utils/cn";
import { labelClassName } from "../utils/label";

/**
 * A label for a Checkbox, Radio or Switch outside a Field: wrap the control
 * and its text in it. Inside a Field, use Field.Label the same way.
 */
export function Label({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"label">) {
  return useRender({
    defaultTagName: "label",
    render,
    ref,
    props: { ...props, className: cn(labelClassName, className) },
  });
}
