import { readFile } from "node:fs/promises"
import type { Plugin } from "vite"

import { highlight } from "./highlight"

/**
 * `import ex from "./examples/button/variantes.tsx?example"` devolve
 * `{ code, html }`: o código-fonte do exemplo e o HTML já destacado pelo Shiki.
 * O mesmo arquivo importado sem a query é o componente que roda na página,
 * então o código mostrado é sempre exatamente o que está na tela.
 */
export function examplesPlugin(): Plugin {
  return {
    name: "rrdl-docs-examples",
    enforce: "pre",
    async load(id) {
      if (!id.endsWith("?example")) return null
      const file = id.slice(0, -"?example".length)
      this.addWatchFile(file)
      const raw = await readFile(file, "utf8")
      // Remove o comentário de cabeçalho (/** … */) usado só como descrição interna.
      const code = raw.replace(/^\/\*\*[\s\S]*?\*\/\s*/, "").trimEnd() + "\n"
      const html = await highlight(code, "tsx")
      return `export default ${JSON.stringify({ code, html })}`
    },
  }
}
