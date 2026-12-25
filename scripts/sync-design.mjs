// DESIGN.md at the repo root is the single source of truth. This copies it into every
// package that should carry it, so the spec travels with the library on npm and lands
// in every scaffolded project (coding agents and Stitch can read it from there).
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const targets = [
  "packages/react/DESIGN.md",
  "packages/native/DESIGN.md",
  "packages/create-lane/templates/react-web/DESIGN.md",
  "packages/create-lane/templates/react-native/DESIGN.md",
];
for (const target of targets) copyFileSync(join(root, "DESIGN.md"), join(root, target));
console.log(`DESIGN.md synced to ${targets.length} places`);
