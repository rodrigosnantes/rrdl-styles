import * as React from "react"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

interface OptionRowProps extends Omit<React.ComponentProps<"label">, "title"> {
  /** Checkbox, RadioGroupItem ou Switch. */
  control: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Descrição em vermelho (ex.: "Obrigatório para continuar."). */
  error?: boolean
  /** Filho de um grupo: indenta 30px. */
  indent?: boolean
  /** `end`: controle à direita, texto à esquerda (padrão do Switch). */
  controlPosition?: "start" | "end"
  disabled?: boolean
}

/** Referência: `.opt-row`, `.opt-row.child`. O rótulo inteiro é clicável. */
function OptionRowImpl({
  control,
  title,
  description,
  error,
  indent,
  controlPosition = "start",
  disabled,
  className,
  ...props
}: OptionRowProps) {
  const text = (
    <span className="min-w-0">
      <span className={cn("block text-sm font-medium text-foreground", disabled && "text-muted-foreground")}>
        {title}
      </span>
      {description != null ? (
        <span className={cn("block text-[13px] text-muted-foreground", error && "text-destructive")}>
          {description}
        </span>
      ) : null}
    </span>
  )
  return (
    <label
      data-slot="option-row"
      data-disabled={disabled || undefined}
      className={cn(
        "flex cursor-pointer items-start gap-3 data-[disabled]:cursor-not-allowed",
        indent && "pl-[30px]",
        controlPosition === "end" && "max-w-[360px] items-center justify-between",
        className
      )}
      {...props}
    >
      {controlPosition === "start" ? (
        <>
          {control}
          {text}
        </>
      ) : (
        <>
          {text}
          {control}
        </>
      )}
    </label>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const OptionRow = withRef(OptionRowImpl, "OptionRow")

export { OptionRow }
export type { OptionRowProps }
