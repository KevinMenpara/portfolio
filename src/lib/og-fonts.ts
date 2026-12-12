import fs from "node:fs";
import path from "node:path";

/** Bricolage Grotesque (static .woff) for generated preview images, read at build time. */
export function ogFonts() {
  const file = (weight: number) =>
    fs.readFileSync(path.join(process.cwd(), "node_modules/@fontsource/bricolage-grotesque/files", `bricolage-grotesque-latin-${weight}-normal.woff`));
  return [
    { name: "Bricolage", data: file(400), weight: 400 as const, style: "normal" as const },
    { name: "Bricolage", data: file(700), weight: 700 as const, style: "normal" as const },
  ];
}
