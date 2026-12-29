import type { ComponentProps } from "react";
import { cn, withBase } from "../utils/cn";
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "../utils/icons";
import { ScrollArea, type ScrollAreaProps } from "./scroll-area";

/*
 * A plain HTML table in a bordered box: Root, Header and Body, with Rows of
 * Head and Cell. The box scrolls sideways when the table is too wide, with
 * the library's thin scrollbar and a fade on whichever side has columns cut
 * off. While it overflows, keyboard users can Tab to the box and scroll it
 * with the arrow keys.
 */

export interface TableRootProps extends ComponentProps<"table"> {
  /**
   * Props for the box around the table, such as `className`. It's a
   * ScrollArea, so `viewportProps` reach the element that scrolls.
   */
  containerProps?: Omit<ScrollAreaProps, "children" | "orientation">;
  /** "compact" makes rows 40px tall instead of 56px. */
  density?: "default" | "compact";
  /**
   * Keeps the header in view while the rows scroll. Give the box a height
   * for that, e.g. `containerProps={{ className: "max-h-96" }}`.
   */
  stickyHeader?: boolean;
  /** Highlights rows on hover, for rows that open something when clicked. */
  interactive?: boolean;
}

/** The `<table>`. Name it with a `<caption>` or an `aria-label`. */
export function TableRoot({
  containerProps,
  density = "default",
  stickyHeader = false,
  interactive = false,
  className,
  ...props
}: TableRootProps) {
  const { viewportProps, ...rootProps } = containerProps ?? {};
  return (
    <ScrollArea
      // Both ways, so a box given a height scrolls down too.
      orientation="both"
      {...rootProps}
      className={withBase(
        [
          "rounded-xl border border-border bg-surface",
          // The fade would hide the edges of a ring on the scrolling element,
          // so the box draws it.
          "has-[>:focus-visible]:outline-2 has-[>:focus-visible]:outline-solid has-[>:focus-visible]:outline-offset-2 has-[>:focus-visible]:outline-primary-9",
        ].join(" "),
        rootProps.className,
      )}
      viewportProps={{
        ...viewportProps,
        className: withBase(
          [
            // A sideways swipe at the end stops here instead of going back a
            // page. Up and down still pass on to the page.
            "overscroll-auto overscroll-x-contain focus-visible:outline-none",
            // Fades whichever side has columns cut off, since overlay
            // scrollbars stay hidden until someone scrolls.
            "[--fade:3rem] [--fade-dir:to_right] rtl:[--fade-dir:to_left]",
            "[mask-image:linear-gradient(var(--fade-dir),transparent,black_min(var(--fade),var(--scroll-area-overflow-x-start,0px)),black_calc(100%-min(var(--fade),var(--scroll-area-overflow-x-end,0px))),transparent)]",
          ].join(" "),
          viewportProps?.className,
        ),
      }}
    >
      <table
        // The other parts style against these.
        data-density={density}
        data-sticky-header={stickyHeader || undefined}
        data-interactive={interactive || undefined}
        className={cn(
          "w-full border-collapse text-body-200 text-foreground",
          className,
        )}
        {...props}
      />
    </ScrollArea>
  );
}

export function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return (
    <thead
      className={cn("[&>tr]:border-b [&>tr]:border-border", className)}
      {...props}
    />
  );
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return (
    <tbody
      className={cn(
        "in-data-interactive:[&>tr]:cursor-pointer in-data-interactive:[&>tr]:transition-colors in-data-interactive:[&>tr]:duration-150",
        "in-data-interactive:[&>tr:not([data-selected])]:hover:bg-neutral-3",
        className,
      )}
      {...props}
    />
  );
}

export interface TableRowProps extends ComponentProps<"tr"> {
  /**
   * Highlights the row as chosen. Pair it with a Checkbox in the row, which
   * is what tells assistive technology.
   */
  selected?: boolean;
}

/** A row, ruled off from the one below it. */
export function TableRow({
  selected = false,
  className,
  ...props
}: TableRowProps) {
  return (
    <tr
      data-selected={selected || undefined}
      className={cn(
        "border-border not-last:border-b data-selected:bg-primary-3",
        className,
      )}
      {...props}
    />
  );
}

const cellClassName =
  "h-14 px-5 py-3 in-data-[density=compact]:h-10 in-data-[density=compact]:py-2";

export interface TableHeadProps extends ComponentProps<"th"> {
  /**
   * Makes the heading a button that sorts by its column, showing which way
   * it's sorted. "none" for a sortable column that isn't the sorted one.
   */
  sort?: "ascending" | "descending" | "none";
  /** Called when the heading is clicked to sort. */
  onSort?: () => void;
}

/** A column heading. `scope="col"` by default. */
export function TableHead({
  sort,
  onSort,
  className,
  children,
  ...props
}: TableHeadProps) {
  const SortIcon =
    sort === "ascending"
      ? ArrowUpIcon
      : sort === "descending"
        ? ArrowDownIcon
        : ArrowUpDownIcon;
  return (
    <th
      scope="col"
      aria-sort={sort}
      className={cn(
        cellClassName,
        "text-left text-label whitespace-nowrap text-foreground-subtle uppercase",
        // A sticky header loses its collapsed border, so it draws its own.
        "in-data-sticky-header:sticky in-data-sticky-header:top-0 in-data-sticky-header:z-1 in-data-sticky-header:bg-surface in-data-sticky-header:shadow-[inset_0_-1px_var(--color-border)]",
        className,
      )}
      {...props}
    >
      {sort ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            "-mx-1 inline-flex cursor-pointer items-center gap-1.5 rounded-xs px-1 uppercase transition-colors duration-150 hover:text-foreground",
            "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
            sort !== "none" && "text-foreground",
          )}
        >
          {children}
          <SortIcon
            className={cn("size-3.5", sort === "none" && "opacity-50")}
          />
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export function TableCell({ className, ...props }: ComponentProps<"td">) {
  return <td className={cn(cellClassName, className)} {...props} />;
}

export const Table = {
  Root: TableRoot,
  Header: TableHeader,
  Body: TableBody,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
};
