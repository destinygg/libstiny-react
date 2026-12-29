import { useRender } from "@base-ui/react/use-render";
import {
  Children,
  createContext,
  isValidElement,
  type ComponentProps,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "../utils/cn";
import { CircleSmallIcon, SearchIcon, XIcon } from "../utils/icons";

/*
 * A sidebar of links, optionally in labelled groups: "Chat" and its links,
 * then "Account" and its links. Groups are flat sections that stay open,
 * with nothing to expand or collapse.
 *
 * A long one can start with a Search, which filters the Items as you type.
 * Without one, every Item shows.
 */

interface RootContextValue {
  query: string;
  setQuery: (query: string) => void;
}

const RootContext = createContext<RootContextValue | null>(null);

/** A `<nav>` holding Items and Groups. Name it with an `aria-label`. */
export function SideNavRoot({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"nav">) {
  const [query, setQuery] = useState("");
  const element = useRender({
    defaultTagName: "nav",
    render,
    ref,
    props: {
      // The Search finds its Items inside this.
      "data-side-nav": "",
      ...props,
      className: cn("flex flex-col gap-0.5 select-none", className),
    },
  });
  return (
    <RootContext.Provider value={{ query, setQuery }}>
      {element}
    </RootContext.Provider>
  );
}

const itemSelector = "[data-side-nav-item]:not([hidden])";

// Lowercased, without accents, so "cafe" finds "Café".
function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

// The text of a label, however it's wrapped: "Emotes", or
// <span>Emotes</span><Badge>3</Badge>.
function nodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return nodeText(node.props.children);
  }
  return Children.toArray(node).map(nodeText).join(" ");
}

// Every word typed has to appear in the label or the keywords.
function matches(query: string, text: string) {
  const haystack = normalize(text);
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export interface SideNavSearchProps extends Omit<
  ComponentProps<"input">,
  "type" | "value" | "defaultValue"
> {
  /** Shown when nothing matches. Defaults to "No pages match". */
  noResults?: ReactNode;
}

/**
 * Filters the Items as you type, matching their labels and `keywords`, and
 * hides Groups left with nothing in them. Put it first in the Root. It's a
 * row like an Item rather than a boxed field, with the magnifier where an
 * Item's icon goes, so it reads as part of the nav.
 *
 * Enter opens the first match, the down arrow moves to it, and Escape
 * clears the search. Named and labelled "Search pages" unless given an
 * `aria-label` or `placeholder`.
 */
export function SideNavSearch({
  noResults = "No pages match",
  onKeyDown,
  onChange,
  className,
  "aria-label": label = "Search pages",
  placeholder = "Search pages",
  ...props
}: SideNavSearchProps) {
  const root = useContext(RootContext);
  const inputRef = useRef<HTMLInputElement>(null);
  const [count, setCount] = useState<number | null>(null);
  const query = root?.query ?? "";
  const searching = query.trim() !== "";

  // Counted from what's showing once the Items have filtered themselves.
  useEffect(() => {
    const nav = inputRef.current?.closest("[data-side-nav]");
    setCount(
      searching && nav ? nav.querySelectorAll(itemSelector).length : null,
    );
  }, [query, searching]);

  function firstMatch() {
    const nav = inputRef.current?.closest("[data-side-nav]");
    return nav?.querySelector<HTMLElement>(itemSelector) ?? null;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === "Enter" && searching) {
      event.preventDefault();
      firstMatch()?.click();
    } else if (event.key === "ArrowDown") {
      const first = firstMatch();
      if (first) {
        event.preventDefault();
        first.focus();
      }
    } else if (event.key === "Escape" && query !== "") {
      // Only this search clears, not a drawer or dialog around the nav.
      event.preventDefault();
      event.stopPropagation();
      root?.setQuery("");
    }
  }

  return (
    <div className="mb-3 flex flex-col gap-3">
      <div
        className={cn(
          "flex h-10 shrink-0 cursor-text items-center gap-4 rounded-md px-4 text-foreground-subtle transition-colors duration-150",
          "hover:bg-neutral-3 has-focus:bg-neutral-3 has-focus:inset-ring has-focus:inset-ring-neutral-7",
          "[&_svg]:shrink-0",
          className,
        )}
        // A click anywhere on the row types into it, as on a field.
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            event.preventDefault();
            inputRef.current?.focus();
          }
        }}
      >
        <SearchIcon
          className="size-5"
          onMouseDown={(event) => {
            event.preventDefault();
            inputRef.current?.focus();
          }}
        />
        <input
          ref={inputRef}
          type="search"
          aria-label={label}
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            onChange?.(event);
            root?.setQuery(event.target.value);
          }}
          onKeyDown={handleKeyDown}
          className={[
            "h-full min-w-0 flex-1 bg-transparent text-body-300 text-foreground outline-none",
            "placeholder:text-foreground-subtle",
            // Ours below replaces the browser's own clear button.
            "[&::-webkit-search-cancel-button]:appearance-none",
          ].join(" ")}
          {...props}
        />
        {query !== "" && (
          <button
            type="button"
            aria-label="Clear search"
            className="-mr-1 flex size-6 cursor-pointer items-center justify-center rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9"
            onClick={() => {
              root?.setQuery("");
              inputRef.current?.focus();
            }}
          >
            <XIcon className="size-4" />
          </button>
        )}
      </div>
      {count === 0 && (
        <p className="m-0 px-4 text-body-200 text-foreground-subtle">
          {noResults}
        </p>
      )}
      <span role="status" className="sr-only">
        {count === null
          ? ""
          : count === 0
            ? noResults
            : `${count} ${count === 1 ? "page" : "pages"}`}
      </span>
    </div>
  );
}

export interface SideNavItemProps extends useRender.ComponentProps<"a"> {
  /** The current page. Also sets `aria-current="page"`. */
  active?: boolean;
  /**
   * The icon before the label, sized to 20px. Every Item has one, so the
   * labels line up: without it, a small circle stands in.
   */
  icon?: ReactNode;
  /**
   * More words a Search matches besides the label, for a page known by
   * other names: `keywords={["ban", "mute"]}` on "Moderation".
   */
  keywords?: string[];
}

/**
 * A link: its `icon`, then its children as the label. Pass a router link
 * through `render`, e.g. `render={<Link to="/" />}`.
 */
export function SideNavItem({
  active = false,
  icon,
  keywords,
  render,
  ref,
  className,
  children,
  ...props
}: SideNavItemProps) {
  const query = useContext(RootContext)?.query ?? "";
  const hidden =
    query.trim() !== "" &&
    !matches(query, [nodeText(children), ...(keywords ?? [])].join(" "));
  return useRender({
    defaultTagName: "a",
    render,
    ref,
    state: { active },
    props: {
      "aria-current": active ? "page" : undefined,
      "data-side-nav-item": "",
      hidden: hidden || undefined,
      ...props,
      className: cn(
        [
          "flex h-10 shrink-0 cursor-pointer items-center gap-4 rounded-md px-4",
          "text-body-300 font-medium text-foreground-muted no-underline transition-colors duration-150",
          "hover:bg-neutral-3 hover:text-foreground data-active:bg-neutral-4 data-active:text-foreground data-active:hover:bg-neutral-5",
          "outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary-9",
          "[&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        ],
        className,
      ),
      children: (
        <>
          {icon ?? <CircleSmallIcon />}
          {children}
        </>
      ),
    },
  });
}

interface GroupContextValue {
  labelId: string;
}

const GroupContext = createContext<GroupContextValue | null>(null);

/**
 * A section of Items under a GroupLabel, which names it for assistive
 * technology. It's set apart from what's around it by more space than
 * between Items.
 */
export function SideNavGroup({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  const labelId = useId();
  const element = useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      role: "group",
      "aria-labelledby": labelId,
      ...props,
      className: cn(
        "flex flex-col gap-0.5 not-first:mt-4 [&+*]:mt-4",
        // Hidden once a Search has filtered out all its Items.
        "[&:not(:has([data-side-nav-item]:not([hidden])))]:hidden",
        className,
      ),
    },
  });
  return (
    <GroupContext.Provider value={{ labelId }}>{element}</GroupContext.Provider>
  );
}

/**
 * The Group's heading, in smaller, dimmer text than its Items. A `<div>` by
 * default; render a heading if it suits the page outline.
 */
export function SideNavGroupLabel({
  render,
  ref,
  className,
  ...props
}: useRender.ComponentProps<"div">) {
  const group = useContext(GroupContext);
  return useRender({
    defaultTagName: "div",
    render,
    ref,
    props: {
      id: group?.labelId,
      ...props,
      // Inset like an Item, so the label lines up with the icons.
      className: cn(
        "px-4 pt-2 pb-1 text-body-200 font-semibold text-foreground-subtle",
        className,
      ),
    },
  });
}

export const SideNav = {
  Root: SideNavRoot,
  Search: SideNavSearch,
  Item: SideNavItem,
  Group: SideNavGroup,
  GroupLabel: SideNavGroupLabel,
};
