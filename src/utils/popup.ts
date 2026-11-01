// Shared by the floating surfaces (Popover, Menu): the box, and a short
// scale-and-fade from the side they open on.
export const popupSurfaceClassName = [
  "rounded-lg border border-border bg-surface shadow-popover outline-none",
  "origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-out-quart motion-reduce:transition-none",
  "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
].join(" ");

export const positionerClassName = "z-(--z-popup) outline-none";
