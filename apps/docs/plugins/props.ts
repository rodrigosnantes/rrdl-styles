import { readdirSync } from "node:fs"
import { join } from "node:path"
import type { Plugin } from "vite"
import { withCustomConfig, type ComponentDoc } from "react-docgen-typescript"

const VIRTUAL_ID = "virtual:rrdl-props"
const RESOLVED_ID = "\0" + VIRTUAL_ID

export interface PropDoc {
  name: string
  type: string
  required: boolean
  defaultValue?: string
  description: string
}

export interface ComponentPropsDoc {
  description: string
  props: PropDoc[]
}

function listComponentFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? listComponentFiles(join(dir, e.name)) : e.name.endsWith(".tsx") ? [join(dir, e.name)] : []
  )
}

/**
 * Módulo virtual com as props de todos os componentes, extraídas dos tipos
 * TypeScript da biblioteca. Props herdadas do React/HTML ou do Radix ficam de
 * fora: a tabela mostra só a API própria do rrdl-styles.
 */
export function propsPlugin(libRoot: string): Plugin {
  let cache: Record<string, ComponentPropsDoc> | undefined

  const parse = () => {
    const parser = withCustomConfig(join(libRoot, "tsconfig.json"), {
      savePropValueAsString: true,
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => !prop.parent?.fileName.includes("node_modules"),
    })
    const docs: ComponentDoc[] = parser.parse(listComponentFiles(join(libRoot, "src/components")))
    const out: Record<string, ComponentPropsDoc> = {}
    for (const d of docs) {
      out[d.displayName] = {
        description: d.description,
        props: Object.values(d.props)
          .map((p) => ({
            name: p.name,
            type: p.type.raw && p.type.raw.length < 90 ? p.type.raw : p.type.name,
            required: p.required,
            defaultValue: p.defaultValue?.value != null ? String(p.defaultValue.value) : undefined,
            description: p.description,
          }))
          .sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name)),
      }
    }
    return out
  }

  return {
    name: "rrdl-docs-props",
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null
    },
    load(id) {
      if (id !== RESOLVED_ID) return null
      cache ??= parse()
      return `export default ${JSON.stringify(cache)}`
    },
    handleHotUpdate({ file }) {
      if (file.startsWith(libRoot.replace(/\\/g, "/")) || file.startsWith(libRoot)) cache = undefined
    },
  }
}
