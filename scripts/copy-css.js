// The theme's `@source "./"` points Tailwind at the directory the CSS sits
// in, so it has to ship next to the built components.
import { copyFileSync } from "node:fs";

for (const file of ["theme.css", "fonts.css"]) {
  copyFileSync(`src/${file}`, `dist/${file}`);
}
