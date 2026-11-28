import { copyFileSync, existsSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import mdx from "@mdx-js/rollup"
import remarkGfm from "remark-gfm"
import rehypeSlug from "rehype-slug"
import rehypeShiki from "@shikijs/rehype"

import { shikiThemes } from "./plugins/highlight"
import { examplesPlugin } from "./plugins/examples"
import { propsPlugin } from "./plugins/props"
import { headingsPlugin } from "./plugins/search"

const libRoot = fileURLToPath(new URL("../../packages/rrdl-styles", import.meta.url))
const pagesDir = fileURLToPath(new URL("./src/pages", import.meta.url))

/** Hospedagem estática (GitHub Pages): rotas profundas caem no 404.html, que é o próprio app. */
function spaFallback(): Plugin {
  return {
    name: "rrdl-docs-spa-fallback",
    apply: "build",
    writeBundle(options) {
      const dir = options.dir ?? "dist"
      if (existsSync(join(dir, "index.html"))) copyFileSync(join(dir, "index.html"), join(dir, "404.html"))
    },
  }
}

export default defineConfig({
  // Em subpasta (ex.: GitHub Pages em /rrdl-styles/), defina DOCS_BASE=/rrdl-styles/
  base: process.env.DOCS_BASE ?? "/",
  plugins: [
    examplesPlugin(),
    {
      enforce: "pre",
      ...mdx({
        providerImportSource: "@mdx-js/react",
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeShiki,
            {
              themes: shikiThemes,
              defaultColor: "light",
              // Expõe a linguagem no <pre> para o rótulo do bloco de código.
              transformers: [{ pre(node: { properties: Record<string, unknown> }) { node.properties["data-language"] = (this as unknown as { options: { lang: string } }).options.lang } }],
            },
          ],
        ],
      }),
    },
    react({ include: /\.(mdx|tsx|ts)$/ }),
    tailwindcss(),
    propsPlugin(libRoot),
    headingsPlugin(pagesDir),
    spaFallback(),
  ],
  build: { chunkSizeWarningLimit: 1500 },
})
