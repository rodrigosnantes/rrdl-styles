/// <reference types="vitest/config" />
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import dts from "vite-plugin-dts"
import { fileURLToPath } from "node:url"
import { copyFileSync, mkdirSync } from "node:fs"
import pkg from "./package.json" with { type: "json" }

const src = fileURLToPath(new URL("./src", import.meta.url))

const external = [
  ...Object.keys(pkg.peerDependencies ?? {}),
  ...Object.keys((pkg as { dependencies?: Record<string, string> }).dependencies ?? {}),
]

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dts({
      tsconfigPath: "./tsconfig.build.json",
      entryRoot: "src",
    }),
    {
      // Arquivos CSS-fonte publicados (para apps que usam Tailwind v4).
      // O CSS compilado (dist/styles.css) é gerado pelo script "build:css".
      name: "rrdl-copy-styles",
      closeBundle() {
        mkdirSync("dist/styles", { recursive: true })
        for (const f of ["globals.css", "tokens.css", "variables.css", "fonts.css"]) {
          copyFileSync(`src/styles/${f}`, `dist/styles/${f}`)
        }
      },
    },
    {
      // Componentes usam estado e efeitos: marca todo módulo como Client Component
      // (Next.js App Router e outros ambientes com React Server Components).
      name: "rrdl-use-client",
      renderChunk(code) {
        return { code: `"use client";
${code}`, map: null }
      },
    },
  ],
  resolve: { alias: { "@": src } },
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: "index",
    },
    sourcemap: true,
    rollupOptions: {
      external: (id) =>
        external.some((dep) => id === dep || id.startsWith(`${dep}/`)) ||
        id === "react/jsx-runtime",
      output: { preserveModules: true, preserveModulesRoot: "src", entryFileNames: "[name].js" },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    css: false,
  },
})
