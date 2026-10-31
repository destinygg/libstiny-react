import { Field as BaseField } from "@base-ui/react/field";
import { withBase } from "../utils/cn";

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
      className={withBase(
        "text-body-200 font-semibold text-foreground data-disabled:text-foreground-subtle",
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
  Description: FieldDescription,
  Error: FieldError,
};
