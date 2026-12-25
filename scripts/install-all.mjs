import { readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const excludedDirs = new Set([
  ".git",
  ".turbo",
  "dist",
  "node_modules",
]);

function findPackageFiles(directory, files = []) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (excludedDirs.has(entry.name)) continue;

    const path = join(directory, entry.name);
    if (entry.name === "templates") continue;

    const packageJson = join(path, "package.json");
    try {
      if (statSync(packageJson).isFile()) files.push(packageJson);
    } catch {
      // No package.json in this directory.
    }

    findPackageFiles(path, files);
  }
  return files;
}

const packageFiles = findPackageFiles(root).filter((file) =>
  relative(root, file).startsWith("packages/") ||
  relative(root, file).startsWith("apps/")
);

const workspaceManifest = join(root, "package.json");
const manifests = [workspaceManifest, ...packageFiles].map((file) => relative(root, file) || "package.json");

console.log("Lane workspace manifests:");
for (const manifest of manifests) console.log(`  - ${manifest}`);

const args = ["install"];
if (process.argv.includes("--frozen-lockfile")) args.push("--frozen-lockfile");
if (process.argv.includes("--force")) args.push("--force");

console.log(`\nRunning pnpm ${args.join(" ")} in ${root}`);
const result = spawnSync("pnpm", args, {
  cwd: root,
  stdio: "inherit",
  env: process.env,
});

if (result.error) {
  console.error(`\nFailed to start pnpm: ${result.error.message}`);
  process.exit(1);
}

process.exit(result.status ?? 1);
