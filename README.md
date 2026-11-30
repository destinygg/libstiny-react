# @destinygg/libstiny-react

React components for destiny.gg, built on [Base UI](https://base-ui.com) and
styled with [Tailwind CSS v4](https://tailwindcss.com). The look follows
[libstiny](https://github.com/destinygg/libstiny): the same dark palette,
radii and fonts. The code shares nothing with it.

## Install

```sh
npm install @destinygg/libstiny-react @base-ui/react tailwindcss
```

Requires React 19 and Tailwind CSS 4.1 or newer.

## Set up the styles

In your app's main stylesheet:

```css
@import "tailwindcss";
@import "@destinygg/libstiny-react/theme.css";
```

The theme brings the color scales, fonts, type scale and radii, and tells
Tailwind to scan the package's components, so there is no `@source` to add.

It **replaces** Tailwind's default palette. Use the library's scales instead:
`neutral`, `primary`, `accent`, `success` and `danger` (steps 1–12), the alpha
scales `black-a-*` and `white-a-*`, and the semantic colors `background`,
`surface`, `overlay`, `border`, `foreground`, `foreground-muted` and
`foreground-subtle`.

Borders default to the `border` color, so a bare `border-b` or `<hr>` matches
the components. Add a color class, such as `border-primary-7`, for any other.

### Fonts

The theme uses Inter, Poppins (`font-display`) and JetBrains Mono
(`font-mono`) but doesn't load them. Self-host them, or load them from Google
Fonts by importing `fonts.css` before Tailwind:

```css
@import "@destinygg/libstiny-react/fonts.css";
@import "tailwindcss";
@import "@destinygg/libstiny-react/theme.css";
```

## Use

```tsx
import { Button, Dialog } from "@destinygg/libstiny-react";

<Dialog.Root>
  <Dialog.Trigger render={<Button />}>Open</Dialog.Trigger>
  <Dialog.Popup>
    <Dialog.Header>
      <Dialog.Title>Hello</Dialog.Title>
    </Dialog.Header>
    <Dialog.Actions>
      <Dialog.Close render={<Button intent="secondary" />}>Close</Dialog.Close>
    </Dialog.Actions>
  </Dialog.Popup>
</Dialog.Root>;
```

Each component can also be imported on its own path, for example
`@destinygg/libstiny-react/button`.

Every part accepts Base UI's props unchanged, so the
[Base UI docs](https://base-ui.com/react/overview/quick-start) apply. On top of that:

- **`className` overrides the defaults.** Classes are merged with
  `tailwind-merge`, so `<Button className="px-8">` replaces the default
  padding. Base UI parts also accept a function of their state:
  `className={(state) => …}`.
- **`render` swaps the element**, on every part including the plain ones
  like `Card.Title` and `Badge`. For example,
  `<Button nativeButton={false} render={<a href="/" />}>`,
  `<Card.Title render={<h2 />}>` to fit the page's heading levels, or
  `<Dialog.Trigger render={<Button />}>` to style a trigger as a button.
- **State is styled through Base UI's data attributes.** For example,
  `data-checked:`, `data-disabled:` and `data-invalid:` work as Tailwind
  variants in your own classes too.
- **`cn()`** is exported for merging classes in your own components with the
  same theme-aware rules.

## Components

| Component          | Parts                                                                                                                                                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`           | `intent` (primary, secondary, tertiary, danger), `size` (sm, md, lg), `iconOnly` (or `"mobile"`, icon-only below 640px), `fullWidth`, `loading`                                                                                  |
| `Badge`            | `intent` (primary, accent, success, danger, neutral), `size` (sm, md), `dot`                                                                                                                                                     |
| `Card`             | `Root` (`prominent`, `interactive`), `Header`, `Title`, `Description`, `Content`, `Footer`, `Separator` (edge to edge). Set the padding with `[--card-padding:…]` so separators follow                                           |
| `Field`            | `Root`, `Label`, `Item`, `Description`, `Error`                                                                                                                                                                                  |
| `Input`            | `size` (sm, md, lg); use inside `Field.Root`; turns red when the field is invalid                                                                                                                                                |
| `Textarea`         | A multi-line `Input`; add `field-sizing-content` to grow with its text                                                                                                                                                           |
| `InputGroup`       | `size`; wraps an `Input` with icons, text or buttons before or after it                                                                                                                                                          |
| `Checkbox`         | `indeterminate`                                                                                                                                                                                                                  |
| `Switch`           | `size` (sm, md)                                                                                                                                                                                                                  |
| `Fieldset`         | `Root`, `Legend`; render a `RadioGroup` as the `Root` to name it; lay the options out in a wrapper of their own                                                                                                                  |
| `RadioGroup`       | Holds `Radio`, `Choicebox` or `SegmentedControl` items                                                                                                                                                                           |
| `Radio`            | Wrap it and its text in a `Label` or `Field.Label`                                                                                                                                                                               |
| `Choicebox`        | `title`, `description`; a radio laid out as a card                                                                                                                                                                               |
| `SegmentedControl` | `Root` (`fullWidth`), `Item` (`intent`: default, accent)                                                                                                                                                                         |
| `Label`            | Wrap a Checkbox, Radio or Switch and its text in it; inside a `Field`, use `Field.Label` the same way                                                                                                                            |
| `Tabs`             | `Root`, `List` (includes the sliding indicator; fades an edge that has tabs cut off), `Tab`, `Panel`                                                                                                                             |
| `Dialog`           | `Root`, `Trigger`, `Popup` (`size`: sm, md, lg), `Header`, `Title`, `Description`, `Actions`, `Close`, `CloseButton`                                                                                                             |
| `AlertDialog`      | Same parts as `Dialog` without `CloseButton`; small by default, and clicking outside doesn't close it                                                                                                                            |
| `Popover`          | `Root`, `Trigger`, `Popup` (`side`, `align`, `arrow`), `Title`, `Description`, `Close`, `CloseButton`                                                                                                                            |
| `Menu`             | `Root`, `Trigger`, `Popup`, `Item` and `LinkItem` (`intent`: default, danger), `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `GroupLabel`, `Separator`, `SubmenuRoot`, `SubmenuTrigger`, `SubmenuPopup`                    |
| `Drawer`           | Off-canvas: `Root` (`swipeDirection`: left, right, down for a bottom sheet), `Trigger`, `Popup`, `Close`, `CloseButton`. Inline: `Panel`. Inside either: `Nav`, `Section` (`title`), `Item` (`active`), `Footer`, `ActionFooter` |
| `ToastProvider`    | Wrap the app once (`position`: bottom-right, top-center); add toasts with `useToastManager()`, or from outside React with `createToastManager()`. `type`: info, success, error, loading                                          |
| `Alert`            | `Root` (`intent`: neutral, primary, success, danger), `Content`, `Title`, `Description`, `Actions`, `CloseButton`; a banner in the page. No role by default: add `role="status"` or `role="alert"` to announce it                |
| `SideNav`          | `Root`, `Item` (`active`), `Category`, `CategoryTrigger`, `CategoryPanel`                                                                                                                                                        |
| `Navbar`           | `Root`, `Links`, `Item` (`active`), `IconItem`, `Title`, `Actions`, `User`                                                                                                                                                       |
| `Breadcrumb`       | `Root`, `Link`, `Current`; draws the dots between crumbs                                                                                                                                                                         |
| `Stepper`          | `Root`, `Step` (`status`: complete, current, upcoming)                                                                                                                                                                           |
| `Table`            | `Root` (`containerProps`, `density`, `stickyHeader`, `interactive`), `Header`, `Body`, `Row` (`selected`), `Head` (`sort`, `onSort`), `Cell`; scrolls sideways inside its box when too wide                                      |
| `Empty`            | `Root` (`fill`), `Icon`, `Title`, `Description`, `Action`                                                                                                                                                                        |
| `Toolbar`          | `Root` (`orientation`), `Button`, `Toggle` and `Link` (`iconOnly`), `Group`, `Separator`; one Tab stop, with arrow keys between controls                                                                                         |
| `Avatar`           | `src`, `alt`, `size` (sm, md, lg, xl, inline); a photo in a circle that falls back to destiny.gg's buddy when there's none or it fails to load                                                                                   |
| `Select`           | `Root` (pass the options as `items` so the trigger shows their labels), `Label`, `Trigger` (`size`, `placeholder`), `Popup`, `Item`, `Group`, `GroupLabel`, `Separator`                                                          |
| `Tooltip`          | `Provider`, `Root`, `Trigger`, `Popup` (`side`); a visual label only, so the trigger keeps its own `aria-label`                                                                                                                  |
| `Toggle`           | `size` (sm, md), `iconOnly`; a button that stays pressed. `ToggleGroup` makes a row of them, one at a time unless `multiple`. In a toolbar, use `Toolbar.Toggle`                                                                 |
| `Skeleton`         | A loading placeholder; a line of text by default, shaped with classes                                                                                                                                                            |
| `ContextMenu`      | `Root`, `Trigger` (the area to right-click), `Popup`; fill it with `Menu` items                                                                                                                                                  |
| `PreviewCard`      | `Root`, `Trigger` (a link), `Popup`; a hover card for mouse users, so it repeats what the linked page shows                                                                                                                      |
| `ScrollArea`       | `orientation` (vertical, horizontal, both), `fade`, `viewportProps`; thin themed scrollbars that show on hover                                                                                                                   |
| `Progress`         | `Root` (`value`; `null` for indeterminate), `Label`, `Value`, `Track`; turns green when complete                                                                                                                                 |
| `Pagination`       | `page`, `pageCount`, and `getHref` for links or `onPageChange` for buttons; always 7 slots past 7 pages                                                                                                                          |
| `Accordion`        | `Root` (`multiple`), `Item`, `Trigger` (in an `<h3>`), `Panel`                                                                                                                                                                   |
| `Slider`           | `Root`, `Label`, `Value`, `Control` (one `Thumb` unless given two for a range), `Thumb`                                                                                                                                          |
| `NumberField`      | `size`, `inputProps`; an input with − and + buttons                                                                                                                                                                              |
| `Kbd`              | A key or shortcut; add `ml-auto` in a `Menu.Item` to push it to the end                                                                                                                                                          |
| `Separator`        | `orientation` (horizontal, vertical); a 1px rule in the border color, with no margin of its own                                                                                                                                  |
| `PasswordInput`    | An `Input` with a button to show what's typed                                                                                                                                                                                    |
| `SearchInput`      | An `Input` with a magnifier and a button to clear it                                                                                                                                                                             |
| `Spinner`          | Sized to the text; hidden from assistive technology unless given an `aria-label`                                                                                                                                                 |

`AlertDialog` focuses the first action when it opens, so put the safe one
(Cancel) first in `Actions`.

`Popover`, `Menu` and `Drawer` render into a portal and include their
positioner, backdrop and viewport, so a popup is one part. Positioning props
(`side`, `align`, `sideOffset`, `alignOffset`) go on `Popup`; anything else for
the positioner or portal goes in `positionerProps` or `portalProps`. Give a
`Drawer.Popup` an `aria-label`, since a drawer usually has no visible title.

Toasts stack in the bottom-right corner and fan out when hovered or focused.
`F6` moves focus to them. Their colors come from the toast's `type`, so
`promise()` turns a loading toast green or red on its own:

```tsx
const toastManager = useToastManager();
toastManager.add({ title: "Saved", type: "success" });
toastManager.add({
  title: "Message deleted",
  actionProps: { children: "Undo", onClick: restore },
});
toastManager.promise(upload(file), {
  loading: "Uploading…",
  success: "Uploaded",
  error: "Upload failed",
});
```

## Development

```sh
npm run storybook   # docs and playground on :6007
npm test            # Vitest: jsdom unit tests, plus styling tests in Chromium
npm run typecheck
npm run lint
npm run build       # dist/ via tsup, plus theme.css and fonts.css
```

Releases use [Changesets](https://github.com/changesets/changesets): add one
with `npx changeset`. Publishing a GitHub release runs a staged npm publish,
which a maintainer approves with `npm stage approve`.
