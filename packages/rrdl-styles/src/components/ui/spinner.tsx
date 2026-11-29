import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

/** Referência: `.spin` — borda 2px na cor do texto com a lateral direita transparente, 0,8s. */
const spinnerVariants = cva(
  "inline-block shrink-0 rounded-full border-current border-r-transparent animate-[rrdl-spin_.8s_linear_infinite]",
  {
    variants: {
      size: {
        sm: "size-4 border-2",
        md: "size-5 border-2",
        lg: "size-6 border-[2.5px]",
        xl: "size-8 border-[3px]",
      },
    },
    defaultVariants: { size: "sm" },
  }
)

interface SpinnerProps extends Omit<React.ComponentProps<"span">, "children">, VariantProps<typeof spinnerVariants> {
  /**
   * Texto lido por leitores de tela (ex.: "Carregando versões"). Sem `label` o
   * spinner é decorativo — use assim dentro de botões com `aria-busy`.
   */
  label?: string
}

/** Indicador de carregamento. Herda a cor do texto: use `text-primary`, `text-icon`… */
function SpinnerImpl({ className, size, label, ...props }: SpinnerProps) {
  return (
    <span
      data-slot="spinner"
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Spinner = withRef(SpinnerImpl, "Spinner")

export { Spinner, spinnerVariants }
export type { SpinnerProps }
