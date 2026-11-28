import { readFileSync, readdirSync } from "node:fs"
import { join, relative } from "node:path"
import GithubSlugger from "github-slugger"
import type { Plugin } from "vite"

const VIRTUAL_ID = "virtual:rrdl-headings"
const RESOLVED_ID = "\0" + VIRTUAL_ID

function listMdx(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? listMdx(join(dir, e.name)) : e.name.endsWith(".mdx") ? [join(dir, e.name)] : []
  )
}

/**
 * Módulo virtual `{ "guia/instalacao": [{ title, id }] }` com os títulos (## e ###)
 * de cada página MDX, para a busca ⌘K encontrar seções. Os ids seguem o mesmo
 * algoritmo do rehype-slug, então os links caem no título certo.
 */
export function headingsPlugin(pagesDir: string): Plugin {
  const build = () => {
    const out: Record<string, { title: string; id: string; depth: number }[]> = {}
    for (const file of listMdx(pagesDir)) {
      const slug = relative(pagesDir, file).replace(/\\/g, "/").replace(/\.mdx$/, "")
      const slugger = new GithubSlugger()
      let inFence = false
      const headings: { title: string; id: string; depth: number }[] = []
      for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
        if (/^```/.test(line)) inFence = !inFence
        if (inFence) continue
        const m = /^(#{2,3})\s+(.+?)\s*$/.exec(line)
        if (!m) continue
        const title = m[2].replace(/`/g, "")
        headings.push({ title, id: slugger.slug(title), depth: m[1].length })
      }
      out[slug] = headings
    }
    return out
  }

  return {
    name: "rrdl-docs-headings",
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null
    },
    load(id) {
      return id === RESOLVED_ID ? `export default ${JSON.stringify(build())}` : null
    },
    handleHotUpdate({ file, server }) {
      if (file.endsWith(".mdx")) {
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
      }
    },
  }
}
