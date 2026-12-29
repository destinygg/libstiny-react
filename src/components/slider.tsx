import { Slider as BaseSlider } from "@base-ui/react/slider";
import { withBase } from "../utils/cn";

/*
 * Picks a number, or a range with two Thumbs, by dragging along a track.
 * Arrow keys step by `step`; Page Up and Down by `largeStep`.
 */

/** Lays out an optional Label and Value above the Control. */
export function SliderRoot({ className, ...props }: BaseSlider.Root.Props) {
  return (
    <BaseSlider.Root
      className={withBase(
        "grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-3",
        className,
      )}
      {...props}
    />
  );
}

export function SliderLabel({ className, ...props }: BaseSlider.Label.Props) {
  return (
    <BaseSlider.Label
      className={withBase(
        "text-body-200 font-semibold text-foreground data-disabled:text-foreground-subtle",
        className,
      )}
      {...props}
    />
  );
}

/** The value as text. Set `format` on the Root to change it. */
export function SliderValue({ className, ...props }: BaseSlider.Value.Props) {
  return (
    <BaseSlider.Value
      className={withBase(
        "col-start-2 text-body-200 font-medium text-foreground-muted tabular-nums",
        className,
      )}
      {...props}
    />
  );
}

/** A handle. Give each of a range's two Thumbs an `aria-label`. */
export function SliderThumb({ className, ...props }: BaseSlider.Thumb.Props) {
  return (
    <BaseSlider.Thumb
      className={withBase(
        [
          "size-5 rounded-full border-2 border-primary-9 bg-white shadow-popover select-none",
          "transition-[scale] duration-150 has-focus-visible:outline-2 has-focus-visible:outline-solid has-focus-visible:outline-offset-2 has-focus-visible:outline-primary-9",
          "in-data-dragging:scale-110 data-disabled:border-neutral-8",
        ].join(" "),
        className,
      )}
      {...props}
    />
  );
}

/**
 * The track. Holds one Thumb unless given Thumbs as children, e.g. two for
 * a range.
 */
export function SliderControl({
  className,
  children,
  ...props
}: BaseSlider.Control.Props) {
  return (
    <BaseSlider.Control
      className={withBase(
        "col-span-2 flex h-5 w-full touch-none items-center select-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <BaseSlider.Track className="h-1.5 w-full rounded-full bg-neutral-4">
        <BaseSlider.Indicator className="rounded-full bg-primary-9 data-disabled:bg-neutral-8" />
        {children ?? <SliderThumb />}
      </BaseSlider.Track>
    </BaseSlider.Control>
  );
}

export const Slider = {
  Root: SliderRoot,
  Label: SliderLabel,
  Value: SliderValue,
  Control: SliderControl,
  Thumb: SliderThumb,
};
