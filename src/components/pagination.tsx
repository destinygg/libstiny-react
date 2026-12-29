import type { ComponentProps, ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "../utils/icons";

/**
 * The pages to show, with a gap (`null`) wherever pages are left out. Up to
 * 7 pages are all shown; past that it's always 7 slots: the first and last
 * pages, the current one and its neighbours, and gaps, filled out from
 * whichever end the current page is near. The control keeps its width as
 * the page changes.
 */
export function paginationRange(page: number, pageCount: number) {
  const pages = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i);
  if (pageCount <= 7) return pages(1, pageCount);
  if (page <= 4) return [...pages(1, 5), null, pageCount];
  if (page >= pageCount - 3)
    return [1, null, ...pages(pageCount - 4, pageCount)];
  return [1, null, page - 1, page, page + 1, null, pageCount];
}

const itemClassName = [
  "inline-flex h-8 min-w-8 shrink-0 cursor-pointer items-center justify-center gap-1 rounded-md px-2",
  "text-body-200 font-semibold text-foreground-muted no-underline tabular-nums transition-colors duration-150",
  "hover:bg-neutral-3 hover:text-foreground",
  "aria-[current=page]:bg-neutral-4 aria-[current=page]:text-foreground",
  "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-9",
  "aria-disabled:pointer-events-none aria-disabled:opacity-40",
  "[&_svg]:size-4 [&_svg]:shrink-0",
].join(" ");

export interface PaginationProps extends Omit<
  ComponentProps<"nav">,
  "onChange"
> {
  /** The current page, counting from 1. */
  page: number;
  pageCount: number;
  /** Renders each page as a link to this URL. */
  getHref?: (page: number) => string;
  /** Renders each page as a button that calls this, when there's no URL. */
  onPageChange?: (page: number) => void;
  /** Labels for Previous and Next, which show from 640px up. */
  previousLabel?: ReactNode;
  nextLabel?: ReactNode;
}

/**
 * Moves between the pages of a long list, such as a Table. Give it either
 * `getHref`, for pages with their own URL, or `onPageChange`.
 */
export function Pagination({
  page,
  pageCount,
  getHref,
  onPageChange,
  previousLabel = "Previous",
  nextLabel = "Next",
  "aria-label": label = "Pagination",
  className,
  ...props
}: PaginationProps) {
  function item(target: number, content: ReactNode, extra: object = {}) {
    const disabled = target < 1 || target > pageCount;
    const current = target === page;
    const shared = {
      className: itemClassName,
      "aria-current": current ? ("page" as const) : undefined,
      "aria-disabled": disabled || undefined,
      ...extra,
    };
    return getHref ? (
      <a href={disabled ? undefined : getHref(target)} {...shared}>
        {content}
      </a>
    ) : (
      <button
        type="button"
        onClick={() => !disabled && !current && onPageChange?.(target)}
        {...shared}
      >
        {content}
      </button>
    );
  }

  return (
    <nav aria-label={label} className={className} {...props}>
      <ul className="m-0 flex list-none flex-wrap items-center gap-1 p-0">
        <li>
          {item(
            page - 1,
            <>
              <ChevronLeftIcon />
              <span className="max-sm:sr-only">{previousLabel}</span>
            </>,
            { rel: "prev" },
          )}
        </li>
        {paginationRange(page, pageCount).map((p, index) => (
          <li key={p ?? `gap-${index}`}>
            {p === null ? (
              <span
                aria-hidden
                className="inline-flex h-8 min-w-8 items-center justify-center text-foreground-subtle"
              >
                …
              </span>
            ) : (
              item(p, p, { "aria-label": `Page ${p}` })
            )}
          </li>
        ))}
        <li>
          {item(
            page + 1,
            <>
              <span className="max-sm:sr-only">{nextLabel}</span>
              <ChevronRightIcon />
            </>,
            { rel: "next" },
          )}
        </li>
      </ul>
    </nav>
  );
}
