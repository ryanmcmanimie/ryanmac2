// Compiles .design-sync/tailwind.css -> .design-sync/.cache/ds.css with the
// repo's own Tailwind v4 (@tailwindcss/postcss). Run before package-build.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";

const here = dirname(fileURLToPath(import.meta.url));
const from = join(here, "tailwind.css");
const to = join(here, ".cache", "ds.css");
const result = await postcss([tailwind({ base: join(here, "..") })]).process(readFileSync(from, "utf8"), { from, to });
mkdirSync(dirname(to), { recursive: true });
writeFileSync(to, result.css);
console.log(`ds.css: ${(result.css.length / 1024).toFixed(0)} KB`);
