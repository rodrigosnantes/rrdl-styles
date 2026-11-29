import { readFileSync } from "node:fs"
import { resolve } from "node:path"

import preset, { colorTokens, fontFamily, radii } from "../tailwind-preset"

const read = (file: string) =>
  // cwd = raiz do pacote (vitest roda de lá); import.meta.url é http sob jsdom
  readFileSync(resolve(process.cwd(), "src/styles", file), "utf8").replace(/\r\n/g, "\n")

const tokensCss = read("tokens.css")
const variablesCss = read("variables.css")
const themeBlock = /@theme inline\s*\{([\s\S]*?)\n\}/.exec(tokensCss)?.[1] ?? ""

/** Variáveis declaradas em um bloco `seletor { ... }` (todas as ocorrências). */
function declared(selector: string) {
  const names = new Set<string>()
  const re = new RegExp(`(?:^|\\n)${selector.replace(".", "\\.")}\\s*\\{([\\s\\S]*?)\\n\\}`, "g")
  for (const [, body] of variablesCss.matchAll(re)) {
    for (const [, name] of body.matchAll(/--([\w-]+)\s*:/g)) names.add(name)
  }
  return names
}

describe("tailwind-preset (v3)", () => {
  it("só declara variáveis com o prefixo --rrdl- (não colide com outros styleguides na página)", () => {
    const names = [...variablesCss.matchAll(/(?:^|[\s;{])--([\w-]+)\s*:/g)].map(([, n]) => n)
    expect(names.length).toBeGreaterThan(0)
    expect(names.filter((n) => !n.startsWith("rrdl-"))).toEqual([])
  })

  it("tem exatamente as cores do @theme inline da biblioteca", () => {
    const themeColors = [...themeBlock.matchAll(/--color-([\w-]+)\s*:\s*var\(--rrdl-([\w-]+)\)/g)]
    expect(themeColors.length).toBeGreaterThan(0)
    for (const [, name, variable] of themeColors) expect(name).toBe(variable)
    expect([...colorTokens].sort()).toEqual(themeColors.map(([, name]) => name).sort())
  })

  it("referencia só variáveis que tokens.css declara no :root", () => {
    const root = declared(":root")
    for (const name of colorTokens) expect(root, `--rrdl-${name}`).toContain(`rrdl-${name}`)
    for (const shadow of ["xs", "lg", "thumb"]) expect(root).toContain(`rrdl-shadow-${shadow}`)
  })

  it("tem os mesmos raios do @theme inline", () => {
    const themeRadii = Object.fromEntries(
      [...themeBlock.matchAll(/--radius-([\w-]+)\s*:\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()])
    )
    expect(radii).toEqual(themeRadii)
  })

  it("tem as mesmas sombras do @theme inline", () => {
    const themeShadows = [...themeBlock.matchAll(/--shadow-([\w-]+)\s*:/g)].map(([, k]) => k).sort()
    const presetShadows = Object.keys(preset.theme.extend.boxShadow as Record<string, string>).sort()
    expect(presetShadows).toEqual(themeShadows)
  })

  it("tem as mesmas famílias de fonte do @theme inline", () => {
    const font = (k: string) => new RegExp(`--font-${k}\\s*:\\s*([^;]+);`).exec(themeBlock)?.[1].trim()
    expect(fontFamily.sans.join(", ")).toBe(font("sans"))
    expect(fontFamily.mono.join(", ")).toBe(font("mono"))
  })

  it("aplica opacidade com color-mix e usa a variável pura sem modificador", () => {
    const primary = (preset.theme.extend.colors as Record<string, (o: { opacityValue?: string }) => string>).primary
    expect(primary({})).toBe("var(--rrdl-primary)")
    expect(primary({ opacityValue: "1" })).toBe("var(--rrdl-primary)")
    expect(primary({ opacityValue: "0.5" })).toBe(
      "color-mix(in srgb, var(--rrdl-primary) calc(0.5 * 100%), transparent)"
    )
  })

  it("usa o mesmo seletor de tema escuro que a biblioteca", () => {
    const variant = /@custom-variant dark \((.+)\);/.exec(tokensCss)?.[1]
    expect(preset.darkMode).toEqual(["variant", variant])
  })

  it("declara as variáveis do tema escuro também para data-rrdl-theme", () => {
    const darkBlocks = variablesCss.match(/^\.dark,\s*\[data-rrdl-theme="dark"\] \{/gm) ?? []
    expect(darkBlocks).toHaveLength((variablesCss.match(/^\.dark\b/gm) ?? []).length)
  })
})
