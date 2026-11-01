import { Field as BaseField } from "@base-ui/react/field";
import { withBase } from "../utils/cn";
import { labelClassName } from "../utils/label";

export function FieldRoot({ className, ...props }: BaseField.Root.Props) {
  return (
    <BaseField.Root
      className={withBase("flex flex-col gap-1", className)}
      {...props}
    />
  );
}

export function FieldLabel({ className, ...props }: BaseField.Label.Props) {
  return (
    <BaseField.Label
      className={withBase(labelClassName, className)}
      {...props}
    />
  );
}

/**
 * One option in a group of Radios or Checkboxes, holding its `Field.Label`
 * and an optional `Field.Description`.
 */
export function FieldItem({ className, ...props }: BaseField.Item.Props) {
  return (
    <BaseField.Item
      className={withBase(
        // Lines the description up with the label's text, past the control.
        "flex flex-col gap-1 [&:has([role=checkbox],[role=radio])>p]:pl-7",
        className,
      )}
      {...props}
    />
  );
}

export function FieldDescription({
  className,
  ...props
}: BaseField.Description.Props) {
  return (
    <BaseField.Description
      className={withBase("m-0 text-body-100 text-foreground-muted", className)}
      {...props}
    />
  );
}

export function FieldError({ className, ...props }: BaseField.Error.Props) {
  return (
    <BaseField.Error
      className={withBase("text-body-100 text-danger-11", className)}
      {...props}
    />
  );
}

export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  Item: FieldItem,
  Description: FieldDescription,
  Error: FieldError,
};
