// Tailwind's outline-none also sets the variable that outline-2 reads its
// style from, so a focus outline drawn after it stays invisible unless it
// sets its style too. Every outline width a variant adds needs its
// outline-solid, under the same variant.
const sources = import.meta.glob<string>(["./*.tsx", "!./*.test.tsx"], {
  query: "?raw",
  import: "default",
  eager: true,
});

const widthPattern = /([^\s"'`]*:)outline-(?:\d+|\[[^\]]+\])(?=[\s"'`]|$)/gm;

describe("focus outlines", () => {
  it("finds the component sources", () => {
    expect(Object.keys(sources).length).toBeGreaterThan(20);
  });

  it.each(Object.entries(sources))(
    "%s sets a style with each width",
    (_, source) => {
      for (const [, variant] of source.matchAll(widthPattern)) {
        expect(source).toContain(`${variant}outline-solid`);
      }
    },
  );
});
