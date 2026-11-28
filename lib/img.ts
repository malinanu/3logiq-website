// Screenshots in public/work: natural sizes, plus 480 and 960 wide variants (made with PIL; see CLAUDE.md).
const DIMS: Record<string, [number, number]> = {
  "/work/astrospin.webp": [1100, 670],
  "/work/frostvale.webp": [1600, 940],
  "/work/runner.webp": [1120, 920],
  "/work/spotto-app.webp": [404, 876],
  "/work/trunc.webp": [1440, 820],
};

/** width, height and a srcset for a /work screenshot, so the browser picks the size it shows. */
export function shot(src: string, sizes: string) {
  const d = DIMS[src];
  if (!d) return { src };
  const base = src.replace(/\.webp$/, "");
  const set = [480, 960].filter((w) => w < d[0]).map((w) => `${base}-${w}.webp ${w}w`);
  return {
    src,
    width: d[0],
    height: d[1],
    sizes,
    srcSet: set.length ? [...set, `${src} ${d[0]}w`].join(", ") : undefined,
  };
}
