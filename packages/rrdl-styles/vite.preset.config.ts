import { defineConfig } from "vite"

/**
 * Build do preset do Tailwind v3 (`rrdl-styles/tailwind-preset`).
 *
 * Separado do build dos componentes: o preset roda no Node, dentro do
 * `tailwind.config.js` do app, então sai em ESM e CJS, sem React e sem o
 * banner "use client". Os tipos (.d.ts) vêm do build principal.
 */
export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: false,
    sourcemap: false,
    minify: false,
    lib: {
      entry: "src/tailwind-preset.ts",
      formats: ["es", "cjs"],
      fileName: (format) => (format === "cjs" ? "tailwind-preset.cjs" : "tailwind-preset.js"),
    },
    rollupOptions: { output: { exports: "named" } },
  },
})
