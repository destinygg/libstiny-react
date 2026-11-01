// Shared by Label and Field.Label. A label that wraps a checkbox, radio or
// switch lays the control out beside its text, in the lighter weight libstiny
// used.
export const labelClassName = [
  "flex w-fit items-center gap-2 text-body-200 font-semibold text-foreground",
  "has-[[role=checkbox],[role=radio],[role=switch]]:font-medium has-[[role=checkbox],[role=radio],[role=switch]]:select-none",
  "has-[[role=switch]]:gap-3",
  "data-disabled:text-foreground-subtle has-data-disabled:cursor-not-allowed has-data-disabled:text-foreground-subtle",
].join(" ");
