import { createHighlighter, type Highlighter } from "shiki"

/** Temas do Shiki: o claro é o padrão e o escuro vem em variáveis (`--shiki-dark`). */
/** "github-light-default": as cores do tema antigo (github-light) não passavam AA sobre fundo claro. */
export const shikiThemes = { light: "github-light-default", dark: "github-dark-dimmed" } as const

let highlighter: Promise<Highlighter> | undefined

export function getHighlighter() {
  highlighter ??= createHighlighter({
    themes: [shikiThemes.light, shikiThemes.dark],
    langs: ["tsx", "ts", "css", "bash", "json", "mdx", "html"],
  })
  return highlighter
}

export async function highlight(code: string, lang = "tsx") {
  const h = await getHighlighter()
  return h.codeToHtml(code, { lang, themes: shikiThemes, defaultColor: "light" })
}
