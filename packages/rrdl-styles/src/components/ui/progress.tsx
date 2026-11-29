import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

const trackVariants = cva("relative w-full overflow-hidden rounded-full bg-muted", {
  variants: {
    size: { sm: "h-1.5", md: "h-2" },
  },
  defaultVariants: { size: "md" },
})

/** Cor da barra: destaque ou os tons vivos de status (`*-dot`). */
const indicatorVariants = cva("h-full rounded-full transition-[width] duration-300 ease-out", {
  variants: {
    variant: {
      primary: "bg-primary",
      success: "bg-success-dot",
      warning: "bg-warning-dot",
      destructive: "bg-destructive-solid",
    },
  },
  defaultVariants: { variant: "primary" },
})

interface ProgressProps
  extends Omit<React.ComponentProps<typeof ProgressPrimitive.Root>, "value">,
    VariantProps<typeof trackVariants>,
    VariantProps<typeof indicatorVariants> {
  /** 0–100. `null` ou `undefined` = indeterminado (animação contínua). */
  value?: number | null
  /** Rótulo 13/500 acima da barra (vira o nome acessível). */
  label?: React.ReactNode
  /** Mostra o percentual à direita do rótulo. */
  showValue?: boolean
  /** Texto de apoio 12px abaixo da barra (ex.: "12 de 40 arquivos"). */
  description?: React.ReactNode
}

/** Barra de progresso: trilho `muted` de 8px (6px no `sm`), barra arredondada. */
function ProgressImpl({
  value,
  max = 100,
  size,
  variant,
  label,
  showValue,
  description,
  className,
  ...props
}: ProgressProps) {
  const id = React.useId()
  const labelId = `${id}-label`
  const descId = `${id}-desc`
  const indeterminate = value == null
  const pct = indeterminate ? 0 : Math.min(100, Math.max(0, (value / max) * 100))

  const bar = (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={indeterminate ? null : value}
      max={max}
      aria-labelledby={label != null ? labelId : undefined}
      aria-describedby={description != null ? descId : undefined}
      className={cn(trackVariants({ size }), label == null && description == null && className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          indicatorVariants({ variant }),
          indeterminate && "absolute inset-y-0 w-1/3 animate-[rrdl-indeterminate_1.4s_ease-in-out_infinite]",
          // Movimento reduzido: barra cheia e translúcida, sem animação.
          indeterminate && "motion-reduce:left-0 motion-reduce:w-full motion-reduce:animate-none motion-reduce:opacity-40"
        )}
        style={indeterminate ? undefined : { width: `${pct}%` }}
      />
    </ProgressPrimitive.Root>
  )

  if (label == null && description == null) return bar

  return (
    <div data-slot="progress-field" className={cn("flex min-w-0 flex-col gap-2", className)}>
      {label != null || showValue ? (
        <div className="flex items-baseline justify-between gap-3 text-[13px] font-medium">
          <span id={labelId} className="text-foreground-2">
            {label}
          </span>
          {showValue && !indeterminate ? (
            <span aria-hidden="true" className="text-foreground tabular-nums">
              {Math.round(pct)}%
            </span>
          ) : null}
        </div>
      ) : null}
      {bar}
      {description != null ? (
        <span id={descId} className="text-xs text-muted-foreground">
          {description}
        </span>
      ) : null}
    </div>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Progress = withRef(ProgressImpl, "Progress")

export { Progress }
export type { ProgressProps }
