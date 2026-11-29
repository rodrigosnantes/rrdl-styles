import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

interface ScrollAreaProps extends React.ComponentProps<typeof ScrollAreaPrimitive.Root> {
  /** Barras a exibir. Padrão: vertical. */
  orientation?: "vertical" | "horizontal" | "both"
  viewportClassName?: string
}

/**
 * Área com rolagem e barra fina (10px) no lugar da barra do sistema. Defina a
 * altura (ou largura) no `className`. O viewport recebe foco pelo teclado para
 * que dê para rolar com as setas.
 */
function ScrollAreaImpl({ className, viewportClassName, orientation = "vertical", children, ...props }: ScrollAreaProps) {
  return (
    <ScrollAreaPrimitive.Root data-slot="scroll-area" className={cn("relative overflow-hidden", className)} {...props}>
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        tabIndex={0}
        className={cn(
          "size-full rounded-[inherit] outline-none transition-[box-shadow] duration-150",
          "focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset",
          viewportClassName
        )}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      {orientation !== "horizontal" ? <ScrollBar orientation="vertical" /> : null}
      {orientation !== "vertical" ? <ScrollBar orientation="horizontal" /> : null}
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

/** Barra: trilho transparente, polegar `border-strong` (hover `icon`), 10px com 2px de folga. */
function ScrollBarImpl({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        "flex touch-none p-0.5 select-none transition-colors duration-150",
        orientation === "vertical" && "h-full w-2.5",
        orientation === "horizontal" && "h-2.5 flex-col",
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-full bg-border-strong transition-colors duration-150 hover:bg-icon"
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const ScrollArea = withRef(ScrollAreaImpl, "ScrollArea")
const ScrollBar = withRef(ScrollBarImpl, "ScrollBar")

export { ScrollArea, ScrollBar }
export type { ScrollAreaProps }
