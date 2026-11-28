import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger, cn } from "rrdl-styles"

import { HighlightedCode } from "./code-block"

type ExampleModule = { default: React.ComponentType }
type ExampleSource = { code: string; html: string }

const components = import.meta.glob<ExampleModule>("../examples/**/*.tsx", { eager: true })
const sources = import.meta.glob<ExampleSource>("../examples/**/*.tsx", {
  eager: true,
  query: "?example",
  import: "default",
})

interface ExampleProps {
  /** Caminho em src/examples sem extensão (ex.: "button/variantes"). */
  name: string
  /** Alinhamento do conteúdo na área de visualização. */
  align?: "center" | "start" | "stretch"
  /** Altura mínima da área de visualização (px). */
  minHeight?: number
  /** Mostra o código já aberto. */
  defaultTab?: "preview" | "code"
}

/**
 * Exemplo ao vivo + código. O código exibido é o próprio arquivo de
 * src/examples, então o que se vê na aba "Código" é exatamente o que roda.
 */
export function Example({ name, align = "center", minHeight = 200, defaultTab = "preview" }: ExampleProps) {
  const key = `../examples/${name}.tsx`
  const Comp = components[key]?.default
  const src = sources[key]

  if (!Comp || !src) {
    return (
      <div role="alert" className="my-6 rounded-xl border border-destructive-border bg-destructive-bg px-4 py-3 text-sm text-destructive">
        Exemplo não encontrado: <code>{name}</code>
      </div>
    )
  }

  return (
    <Tabs defaultValue={defaultTab} className="not-prose my-6 overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border pr-2 pl-1">
        <TabsList aria-label={`Exemplo ${name}`} className="border-b-0">
          <TabsTrigger value="preview">Visualização</TabsTrigger>
          <TabsTrigger value="code">Código</TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="preview" className="focus-visible:ring-inset">
        <div
          className={cn(
            "flex flex-wrap gap-4 bg-background p-8 max-sm:p-5",
            align === "center" && "items-center justify-center",
            align === "start" && "items-start justify-start",
            align === "stretch" && "flex-col items-stretch"
          )}
          style={{ minHeight }}
        >
          <Comp />
        </div>
      </TabsContent>
      <TabsContent value="code" className="bg-card focus-visible:ring-inset">
        <HighlightedCode html={src.html} code={src.code} maxHeight={520} />
      </TabsContent>
    </Tabs>
  )
}
