import { useRender } from "@base-ui/react/use-render";
import type { ComponentProps } from "react";
import { cn } from "../utils/cn";

/*
 * The trail to the current page: Links, ending in Current. A dot is drawn
 * between crumbs, so there's no separator to place.
 */

const crumbClassName =
  "flex items-center gap-2.5 not-first:before:size-0.75 not-first:before:shrink-0 not-first:before:rounded-full not-first:before:bg-neutral-7 not-first:before:content-['']";

/** A `<nav>` labelled "Breadcrumb", around an ordered list of crumbs. */
export function BreadcrumbRoot({
  "aria-label": label = "Breadcrumb",
  className,
  children,
  ...props
}: ComponentProps<"nav">) {
  return (
    <nav aria-label={label} className={className} {...props}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-2.5 p-0 text-body-200 font-medium text-foreground-subtle">
        {children}
      </ol>
    </nav>
  );
}

/**
 * A crumb that links back up the trail. Pass a router link through
 * `render`. An icon, such as a back arrow, is sized to the text.
 */
export function BreadcrumbLink({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"a">) {
  const link = useRender({
    defaultTagName: "a",
    render,
    ref,
    props: {
      ...props,
      className: cn(
        [
          "inline-flex items-center gap-1.5 rounded-xs text-foreground-muted no-underline transition-colors duration-150 hover:text-foreground",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary-9",
          "[&_svg]:size-[1.05em] [&_svg]:shrink-0",
        ],
        className,
      ),
    },
  });
  return <li className={crumbClassName}>{link}</li>;
}

/** The last crumb: the page you're on. */
export function BreadcrumbCurrent({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <li className={crumbClassName}>
      <span
        aria-current="page"
        className={cn("text-foreground", className)}
        {...props}
      />
    </li>
  );
}

export const Breadcrumb = {
  Root: BreadcrumbRoot,
  Link: BreadcrumbLink,
  Current: BreadcrumbCurrent,
};
