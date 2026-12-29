import { Radio as BaseRadio } from "@base-ui/react/radio";
import { useId, type ReactNode } from "react";
import { withBase } from "../utils/cn";

export interface ChoiceboxProps extends Omit<BaseRadio.Root.Props, "title"> {
  /** The bold first line. Names the choice. */
  title: ReactNode;
  /** The line below the title. Describes the choice. */
  description?: ReactNode;
}

/**
 * A large radio laid out as a card, for choices that need a description,
 * such as plans. Put several in a `RadioGroup`; anything passed as
 * `children` goes below the description.
 */
export function Choicebox({
  title,
  description,
  className,
  children,
  ...props
}: ChoiceboxProps) {
  const titleId = useId();
  const descriptionId = useId();
  return (
    <BaseRadio.Root
      aria-labelledby={titleId}
      aria-describedby={description != null ? descriptionId : undefined}
      render={<div />}
      className={withBase(
        [
          "group/choicebox relative flex cursor-pointer flex-col gap-1 rounded-md border p-5 pr-12",
          "border-neutral-7 bg-surface transition-[background-color,border-color,box-shadow] duration-150",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-9",
          "hover:not-data-disabled:border-neutral-8 hover:not-data-disabled:bg-neutral-3",
          "data-checked:border-primary-7 data-checked:bg-primary-3 data-checked:shadow-glow-primary",
          "hover:not-data-disabled:data-checked:border-primary-8 hover:not-data-disabled:data-checked:bg-primary-4",
          "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        ].join(" "),
        className,
      )}
      {...props}
    >
      <span
        id={titleId}
        className="text-body-300 font-semibold text-foreground group-data-checked/choicebox:text-primary-11"
      >
        {title}
      </span>
      {description != null && (
        <span
          id={descriptionId}
          className="text-body-200 font-medium text-foreground-subtle group-data-checked/choicebox:text-primary-11"
        >
          {description}
        </span>
      )}
      {children}
      <span
        className={[
          "absolute top-3 right-3 flex size-5 items-center justify-center rounded-full border",
          "border-neutral-7 text-primary-9 transition-colors duration-150",
          "group-hover/choicebox:border-neutral-8",
          "group-data-checked/choicebox:border-primary-9 group-hover/choicebox:group-data-checked/choicebox:border-primary-10 group-hover/choicebox:group-data-checked/choicebox:text-primary-10",
        ].join(" ")}
      >
        <BaseRadio.Indicator className="size-2.5 rounded-full bg-current transition-[scale] duration-150 ease-out-quart motion-reduce:transition-none data-starting-style:scale-0 data-ending-style:scale-0" />
      </span>
    </BaseRadio.Root>
  );
}
