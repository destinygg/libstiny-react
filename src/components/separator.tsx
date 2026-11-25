import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { cn, withBase } from "../utils/cn";

/**
 * A 1px rule in the border color, between sections of a page, a card or a
 * list of settings. Horizontal by default, across its container; a vertical
 * one goes in a flex row and stretches to its height. It has no margin of its
 * own: add the spacing that suits where it's used, such as `my-4`.
 */
export function Separator({ className, ...props }: BaseSeparator.Props) {
  return (
    <BaseSeparator
      className={withBase(
        cn(
          "shrink-0 bg-border",
          "data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
          "data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        ),
        className,
      )}
      {...props}
    />
  );
}
