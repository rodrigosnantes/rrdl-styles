import * as React from "react"
import { withRef } from "@/lib/with-ref"

type Theme = "light" | "dark" | "system"
type ResolvedTheme = "light" | "dark"

interface ThemeContextValue {
  theme: Theme
  resolvedTheme: ResolvedTheme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null)

interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: Theme
  /** Chave no localStorage. */
  storageKey?: string
  /** Elemento que recebe a classe `.dark`. Padrão: `<html>`. */
  target?: () => HTMLElement
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined" || !window.matchMedia) return "light"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

/**
 * Aplica `.dark` no `<html>`, salva a escolha no localStorage e aceita "system".
 * Trocar o tema não recarrega a página: todos os tokens são variáveis CSS.
 */
function ThemeProviderImpl({
  children,
  defaultTheme = "system",
  storageKey = "rrdl-theme",
  target = () => document.documentElement,
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(() => {
    if (typeof window === "undefined") return defaultTheme
    const saved = window.localStorage.getItem(storageKey)
    return saved === "light" || saved === "dark" || saved === "system" ? saved : defaultTheme
  })
  const [system, setSystem] = React.useState<ResolvedTheme>(getSystemTheme)

  React.useEffect(() => {
    if (!window.matchMedia) return
    const mql = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => setSystem(mql.matches ? "dark" : "light")
    mql.addEventListener("change", onChange)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  const resolvedTheme: ResolvedTheme = theme === "system" ? system : theme

  React.useEffect(() => {
    const el = target()
    el.classList.toggle("dark", resolvedTheme === "dark")
    el.style.colorScheme = resolvedTheme
  }, [resolvedTheme, target])

  const setTheme = React.useCallback(
    (t: Theme) => {
      setThemeState(t)
      try {
        window.localStorage.setItem(storageKey, t)
      } catch {
        /* armazenamento indisponível */
      }
    },
    [storageKey]
  )

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
      toggleTheme: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    }),
    [theme, resolvedTheme, setTheme]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

function subscribeHtmlClass(cb: () => void) {
  if (typeof MutationObserver === "undefined") return () => {}
  const obs = new MutationObserver(cb)
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  return () => obs.disconnect()
}

function readHtmlTheme(): ResolvedTheme {
  return typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light"
}

/** Fora de um ThemeProvider, acompanha e escreve a classe `.dark` do `<html>` diretamente. */
function useTheme(): ThemeContextValue {
  const ctx = React.useContext(ThemeContext)
  const fallback = React.useSyncExternalStore(subscribeHtmlClass, readHtmlTheme, () => "light" as const)
  if (ctx) return ctx
  const apply = (t: Theme) => {
    const r = t === "system" ? getSystemTheme() : t
    document.documentElement.classList.toggle("dark", r === "dark")
  }
  return {
    theme: fallback,
    resolvedTheme: fallback,
    setTheme: apply,
    toggleTheme: () => apply(fallback === "dark" ? "light" : "dark"),
  }
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const ThemeProvider = withRef(ThemeProviderImpl, "ThemeProvider")

export { ThemeProvider, useTheme }
export type { Theme, ResolvedTheme, ThemeProviderProps, ThemeContextValue }
