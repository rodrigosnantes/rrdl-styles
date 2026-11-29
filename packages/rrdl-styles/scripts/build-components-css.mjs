/**
 * Pós-processa o CSS dos componentes para apps com Tailwind v3
 * (`dist/components.css`, entrada em `src/styles/components.css`).
 *
 * O app v3 inclui `node_modules/rrdl-styles/dist/**\/*.js` no `content` e gera,
 * no CSS dele, as classes dos componentes que o v3 entende. Este arquivo
 * completa com o que só o v4 sabe gerar. Uma classe nunca pode vir dos dois:
 * v3 e v4 escrevem algumas utilitárias de jeitos diferentes (ex.: `translate-x-*`
 * usa `transform` no v3 e a propriedade `translate` no v4, com as mesmas
 * variáveis) e as duas regras somariam.
 *
 * Passos:
 * 1. Roda o Tailwind v3 (com o preset) sobre o dist, como o app faria.
 * 2. Remove do CSS v4 toda regra cuja utilitária o v3 também gerou.
 * 3. Remove a camada `base` (body, links, foco): o app mantém os estilos dele.
 * 4. Desembrulha as demais camadas (`@layer`): CSS sem camada sempre vence CSS
 *    em camada, então o reset do app v3 apagaria fundos e bordas.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"
import path from "node:path"
import postcss from "postcss"

const require = createRequire(import.meta.url)
const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const [input, output] = process.argv.slice(2)

/** Primeira classe do seletor, sem escape: `.hover\:bg-x:hover` → `hover:bg-x`. */
function utilityOf(selector) {
  const match = /\.((?:\\.|[^\s.:#[>+~,()\\])+)/.exec(selector)
  return match ? match[1].replace(/\\(.)/g, "$1") : null
}

async function classesFromTailwindV3() {
  const tailwindV3 = require("tailwindcss-v3")
  const preset = require(path.join(pkgRoot, "dist/tailwind-preset.cjs"))
  const result = await postcss([
    tailwindV3({
      presets: [preset.default ?? preset],
      content: [path.join(pkgRoot, "dist/**/*.js").replace(/\\/g, "/")],
      corePlugins: { preflight: false },
    }),
  ]).process("@tailwind components; @tailwind utilities;", { from: undefined })

  const classes = new Set()
  result.root.walkRules((rule) => {
    for (const selector of rule.selectors) {
      const name = utilityOf(selector)
      if (name) classes.add(name)
    }
  })
  return classes
}

const v3Classes = await classesFromTailwindV3()
const root = postcss.parse(readFileSync(input, "utf8"), { from: input })

let removed = 0
let kept = 0
root.walkRules((rule) => {
  // keyframes e regras sem classe (ex.: [hidden], :root) ficam
  if (rule.parent?.type === "atrule" && /keyframes/.test(rule.parent.name)) return
  const names = rule.selectors.map(utilityOf)
  if (names.some((n) => n === null)) return
  if (names.every((n) => v3Classes.has(n))) {
    rule.remove()
    removed++
  } else kept++
})

// camadas: tira `base`, desembrulha o resto
for (let pass = 0; pass < 5; pass++) {
  root.walkAtRules("layer", (atRule) => {
    if (!atRule.nodes) return atRule.remove()
    if (atRule.params.trim() === "base") return atRule.remove()
    atRule.replaceWith(atRule.nodes)
  })
}

// @media/@supports que ficaram vazios
root.walkAtRules((atRule) => {
  if (atRule.nodes && atRule.nodes.length === 0) atRule.remove()
})

let remaining = 0
root.walkAtRules("layer", () => remaining++)
if (remaining) throw new Error(`build-components-css: ${remaining} @layer ainda no CSS`)

writeFileSync(output, root.toString())
console.log(`components.css: ${kept} regras só do v4, ${removed} deixadas para o Tailwind v3 do app`)
