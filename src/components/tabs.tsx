import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { useCallback, type Ref } from "react";
import { withBase } from "../utils/cn";

/**
 * Marks which ends of a scrolling list have tabs cut off, as
 * `data-overflow-start` and `data-overflow-end`. Set on the element directly,
 * so scrolling doesn't re-render the list.
 */
function useOverflowEdges(ref: Ref<HTMLDivElement> | undefined) {
  return useCallback(
    (node: HTMLDivElement | null): (() => void) | undefined => {
      if (!node) return;
      const cleanupRef = setRef(ref, node);

      const update = () => {
        // scrollLeft runs negative in right-to-left layouts.
        const scrolled = Math.abs(node.scrollLeft);
        const hidden = node.scrollWidth - node.clientWidth;
        node.toggleAttribute("data-overflow-start", scrolled > 1);
        node.toggleAttribute("data-overflow-end", hidden - scrolled > 1);
      };
      update();
      node.addEventListener("scroll", update, { passive: true });
      // Watch the tabs as well as the list: a label changing or a web font
      // loading changes the scroll width without resizing the list.
      const observer =
        typeof ResizeObserver === "undefined"
          ? undefined
          : new ResizeObserver(update);
      observer?.observe(node);
      for (const child of node.children) observer?.observe(child);

      return () => {
        node.removeEventListener("scroll", update);
        observer?.disconnect();
        cleanupRef?.();
      };
    },
    [ref],
  );
}

function setRef<T>(
  ref: Ref<T> | undefined,
  value: T,
): (() => void) | undefined {
  if (typeof ref === "function") {
    const cleanup = ref(value);
    return () => {
      if (typeof cleanup === "function") cleanup();
      else ref(null);
    };
  }
  if (ref) {
    ref.current = value;
    return () => {
      ref.current = null;
    };
  }
  return undefined;
}

export function TabsRoot({ className, ...props }: BaseTabs.Root.Props) {
  return (
    <BaseTabs.Root
      className={withBase(
        "flex flex-col data-[orientation=vertical]:flex-row",
        className,
      )}
      {...props}
    />
  );
}

export function TabsList({
  className,
  children,
  ref,
  ...props
}: BaseTabs.List.Props) {
  const overflowRef = useOverflowEdges(ref);
  return (
    <BaseTabs.List
      ref={overflowRef}
      className={withBase(
        [
          // Scrolls sideways when the tabs don't fit. The indicator is
          // positioned inside the list, so it scrolls with them.
          "relative flex overflow-x-auto [scrollbar-width:none] shadow-[inset_0_-1px_0_var(--color-neutral-7)]",
          // Fades whichever end has tabs cut off, since the scrollbar is
          // hidden.
          "[--fade-dir:to_right] [--fade-end:0px] [--fade-start:0px] rtl:[--fade-dir:to_left]",
          "data-overflow-end:[--fade-end:3rem] data-overflow-start:[--fade-start:3rem]",
          "[&[data-overflow-start],&[data-overflow-end]]:[mask-image:linear-gradient(var(--fade-dir),transparent,black_var(--fade-start),black_calc(100%-var(--fade-end)),transparent)]",
          "data-[orientation=vertical]:flex-col data-[orientation=vertical]:shadow-[inset_-1px_0_0_var(--color-neutral-7)]",
        ].join(" "),
        className,
      )}
      {...props}
    >
      {children}
      <BaseTabs.Indicator
        className={[
          "absolute bg-primary-9 transition-[translate,width,height] duration-200 ease-in-out-quart motion-reduce:transition-none",
          "bottom-0 left-0 h-[3px] w-(--active-tab-width) translate-x-(--active-tab-left)",
          "data-[orientation=vertical]:top-0 data-[orientation=vertical]:right-0 data-[orientation=vertical]:bottom-auto data-[orientation=vertical]:left-auto",
          "data-[orientation=vertical]:h-(--active-tab-height) data-[orientation=vertical]:w-[3px]",
          "data-[orientation=vertical]:translate-x-0 data-[orientation=vertical]:translate-y-(--active-tab-top)",
        ].join(" ")}
      />
    </BaseTabs.List>
  );
}

export function TabsTab({ className, ...props }: BaseTabs.Tab.Props) {
  return (
    <BaseTabs.Tab
      className={withBase(
        [
          "flex h-10 shrink-0 cursor-pointer items-center justify-center gap-3 px-4 whitespace-nowrap select-none data-[orientation=vertical]:justify-start",
          "text-body-300 font-medium text-foreground transition-colors duration-150",
          "hover:not-data-disabled:bg-neutral-3 data-active:text-primary-11",
          "outline-none focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
          "data-disabled:cursor-not-allowed data-disabled:text-foreground-subtle",
          "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        ].join(" "),
        className,
      )}
      {...props}
    />
  );
}

export function TabsPanel({ className, ...props }: BaseTabs.Panel.Props) {
  return (
    <BaseTabs.Panel
      className={withBase(
        "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
        className,
      )}
      {...props}
    />
  );
}

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Tab: TabsTab,
  Panel: TabsPanel,
};
