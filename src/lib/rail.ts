// The looks of the article rail (ArticleRail.astro, rail.css). A post picks one with `rail:` in its metadata.
// - candle (the default): a star marks the part being read; a candle on its candlestick burns down as the
//   page is read, and goes out at the end. Its figure counts down what is left, from 100% to 0%.
// - manuscript: numbered in red like a rubricated page; a pointing hand marks the part being read, a quill
//   draws the line of progress.
// - heraldry: a shield for every part; a sword's blade fills as the page is read.
// Each has one colour, which the article's links and the reading hairline on small screens take up too.
export const railThemes = ["candle", "manuscript", "heraldry"] as const;
export type RailTheme = (typeof railThemes)[number];
export const defaultRailTheme: RailTheme = "candle";

// 1 → i, 4 → iv, 12 → xii. Lower case, as chapters are numbered in the margin of a manuscript.
export function roman(n: number): string {
  const steps: [number, string][] = [
    [1000, "m"], [900, "cm"], [500, "d"], [400, "cd"], [100, "c"], [90, "xc"],
    [50, "l"], [40, "xl"], [10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"],
  ];
  let out = "";
  for (const [value, numeral] of steps) {
    while (n >= value) {
      out += numeral;
      n -= value;
    }
  }
  return out;
}
