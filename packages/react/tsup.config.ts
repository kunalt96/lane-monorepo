import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom", "react/jsx-runtime"],
  // Components use hooks and context, so mark the bundle as a client module (Next.js App Router).
  banner: { js: '"use client";' },
});
