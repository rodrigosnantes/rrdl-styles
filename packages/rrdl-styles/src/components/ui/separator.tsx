import * as React from "react"
import { Separator as SeparatorPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

interface SeparatorProps extends React.ComponentProps<typeof SeparatorPrimitive.Root> {
  /** Texto no meio da linha (ex.: "ou"), 12/500 `muted-foreground`. Só horizontal. */
  label?: React.ReactNode
}

/**
 * Linha de 1px na cor `border` (o mesmo `.sep` dos menus e o `border-t` dos
 * cards). Decorativa por padrão; passe `decorative={false}` quando ela separar
 * grupos de conteúdo que leitores de tela devem anunciar.
 */
function SeparatorImpl({ className, orientation = "horizontal", decorative = true, label, ...props }: SeparatorProps) {
  if (label != null && orientation === "horizontal") {
    return (
      <div data-slot="separator-labeled" className={cn("flex w-full items-center gap-3", className)}>
        <SeparatorPrimitive.Root decorative className="h-px flex-1 bg-border" />
        <span className="shrink-0 text-xs font-medium text-muted-foreground">{label}</span>
        <SeparatorPrimitive.Root decorative className="h-px flex-1 bg-border" />
      </div>
    )
  }
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      orientation={orientation}
      decorative={decorative}
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch",
        className
      )}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Separator = withRef(SeparatorImpl, "Separator")

export { Separator }
export type { SeparatorProps }
