// Theme colors as the browser computes them, for comparing against
// getComputedStyle. Read from the theme so the tests don't repeat hex values.
export function themeColor(name: string) {
  const probe = document.createElement("div");
  probe.style.color = `var(--color-${name})`;
  document.body.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}
