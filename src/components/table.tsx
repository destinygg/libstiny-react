import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

/*
 * A plain HTML table in a bordered box: Root, Header and Body, with Rows of
 * Head and Cell. The box scrolls sideways when the table is too wide.
 */

export interface TableRootProps extends ComponentProps<"table"> {
  /** Props for the scrolling box around the table, such as `className`. */
  containerProps?: ComponentProps<"div">;
}

/** The `<table>`. Name it with a `<caption>` or an `aria-label`. */
export function TableRoot({
  containerProps,
  className,
  ...props
}: TableRootProps) {
  return (
    <div
      {...containerProps}
      className={cn(
        "overflow-x-auto rounded-xl border border-border bg-surface",
        containerProps?.className,
      )}
    >
      <table
        className={cn(
          "w-full border-collapse text-body-200 text-foreground",
          className,
        )}
        {...props}
      />
    </div>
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
  return <tbody className={className} {...props} />;
}

/** A row, ruled off from the one below it. */
export function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr
      className={cn("border-border not-last:border-b", className)}
      {...props}
    />
  );
}

/** A column heading. `scope="col"` by default. */
export function TableHead({ className, ...props }: ComponentProps<"th">) {
  return (
    <th
      scope="col"
      className={cn(
        "h-14 px-5 py-3 text-left text-label whitespace-nowrap text-foreground-subtle uppercase",
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: ComponentProps<"td">) {
  return <td className={cn("h-14 px-5 py-3", className)} {...props} />;
}

export const Table = {
  Root: TableRoot,
  Header: TableHeader,
  Body: TableBody,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
};
