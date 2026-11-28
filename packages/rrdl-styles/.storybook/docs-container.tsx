import * as React from "react"
import { DocsContainer, type DocsContainerProps } from "@storybook/addon-docs/blocks"

import { Toaster } from "../src/components/ui/sonner"
import { TooltipProvider } from "../src/components/ui/tooltip"
import { darkTheme, lightTheme } from "./theme"

type Globals = Record<string, unknown>

interface ChannelLike {
  on(event: string, cb: (payload: { globals: Globals }) => void): void
  off(event: string, cb: (payload: { globals: Globals }) => void): void
}

interface StoreLike {
  userGlobals?: { get?: () => Globals; globals?: Globals }
  globals?: { get?: () => Globals }
}

/** Lê o tema escolhido na barra do Storybook (addon-themes: "claro" | "escuro"). */
function readTheme(context: DocsContainerProps["context"]): string {
  const store = (context as unknown as { store?: StoreLike }).store
  const globals = store?.userGlobals?.get?.() ?? store?.userGlobals?.globals ?? store?.globals?.get?.() ?? {}
  return typeof globals.theme === "string" ? globals.theme : "claro"
}

/**
 * Container das páginas de documentação: acompanha o tema claro/escuro da
 * barra (aplica `.dark` no `<html>`, como no app) e troca o tema do Storybook
 * junto. Também mantém um único `Toaster`, para que páginas com várias
 * stories não mostrem o mesmo toast repetido.
 */
export function ThemedDocsContainer({ children, context }: React.PropsWithChildren<DocsContainerProps>) {
  const [theme, setTheme] = React.useState(() => readTheme(context))

  React.useEffect(() => {
    const channel = (context as unknown as { channel?: ChannelLike }).channel
    if (!channel) return
    const onGlobals = ({ globals }: { globals: Globals }) => {
      if (typeof globals.theme === "string") setTheme(globals.theme)
    }
    channel.on("globalsUpdated", onGlobals)
    return () => channel.off("globalsUpdated", onGlobals)
  }, [context])

  const dark = theme === "escuro"
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  return (
    <DocsContainer context={context} theme={dark ? darkTheme : lightTheme}>
      <TooltipProvider>
        {children}
        <Toaster />
      </TooltipProvider>
    </DocsContainer>
  )
}
