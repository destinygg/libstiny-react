import { Progress as BaseProgress } from "@base-ui/react/progress";
import { withBase } from "../utils/cn";

/*
 * How far a task has got, such as an upload. With `value={null}` it shows
 * that something is happening without saying how much is left.
 */

/** Lays out an optional Label and Value above the Track. */
export function ProgressRoot({ className, ...props }: BaseProgress.Root.Props) {
  return (
    <BaseProgress.Root
      className={withBase(
        "grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2",
        className,
      )}
      {...props}
    />
  );
}

export function ProgressLabel({
  className,
  ...props
}: BaseProgress.Label.Props) {
  return (
    <BaseProgress.Label
      className={withBase(
        "text-body-200 font-semibold text-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** The amount as text, a percentage by default. Set `format` to change it. */
export function ProgressValue({
  className,
  ...props
}: BaseProgress.Value.Props) {
  return (
    <BaseProgress.Value
      className={withBase(
        "col-start-2 text-body-200 font-medium text-foreground-muted tabular-nums",
        className,
      )}
      {...props}
    />
  );
}

/** The bar. Turns green when complete. */
export function ProgressTrack({
  className,
  ...props
}: BaseProgress.Track.Props) {
  return (
    <BaseProgress.Track
      className={withBase(
        "col-span-2 h-1.5 overflow-hidden rounded-full bg-neutral-4",
        className,
      )}
      {...props}
    >
      <BaseProgress.Indicator
        className={[
          "block h-full rounded-full bg-primary-9 transition-[width,background-color] duration-300 ease-out-quart motion-reduce:transition-none",
          "data-complete:bg-success-9",
          "data-indeterminate:w-1/3 data-indeterminate:animate-indeterminate motion-reduce:data-indeterminate:animate-none motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:opacity-50",
        ].join(" ")}
      />
    </BaseProgress.Track>
  );
}

export const Progress = {
  Root: ProgressRoot,
  Label: ProgressLabel,
  Value: ProgressValue,
  Track: ProgressTrack,
};
