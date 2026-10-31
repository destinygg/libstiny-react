import { readdirSync } from "node:fs";
import { defineConfig } from "tsup";

// One entry per component, so `@destinygg/libstiny-react/button` and a bundler
// tree-shaking the root entry both load only that component. Built from the
// directory so a new component can't be left out and end up inlined into
// index.js.
const components = Object.fromEntries(
  readdirSync("src/components")
    .filter((file) => file.endsWith(".tsx") && !file.endsWith(".test.tsx"))
    .map((file) => {
      const name = file.replace(/\.tsx$/, "");
      return [`components/${name}`, `src/components/${file}`];
    }),
);

export default defineConfig({
  entry: { index: "src/index.ts", ...components },
  format: ["esm"],
  platform: "browser",
  target: "es2022",
  splitting: true,
  dts: true,
  tsconfig: "tsconfig.build.json",
  sourcemap: true,
  clean: true,
  // Base UI parts share React context, so they must come from the app's single
  // copy of each.
  external: ["react", "react-dom", /^react\//, /^@base-ui\/react/],
  // esbuild drops module-level directives when bundling. Every component uses
  // Base UI hooks or passes a className function, so all of them are client
  // components.
  banner: { js: '"use client";' },
  esbuildOptions(options) {
    options.chunkNames = "_chunks/[name]-[hash]";
  },
});
