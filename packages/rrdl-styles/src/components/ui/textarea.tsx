import * as React from "react"

import { cn } from "@/lib/utils"
import { inputBaseClasses } from "@/components/ui/input"
import { withRef } from "@/lib/with-ref"

interface TextareaProps extends React.ComponentProps<"textarea"> {
  /** Mostra "N/máx." abaixo, à direita. Requer `maxLength`. */
  showCount?: boolean
  /**
   * Cresce com o texto (CSS `field-sizing: content`), até 320px. Navegadores
   * sem suporte mantêm a altura mínima com rolagem.
   */
  autoResize?: boolean
}

/** Referência: `textarea.inp` — mesmo campo do Input, min-h 104px, py-3. */
function TextareaImpl({ className, showCount, autoResize, maxLength, onChange, value, defaultValue, ...props }: TextareaProps) {
  const [innerLength, setInnerLength] = React.useState(() => String(defaultValue ?? "").length)
  const length = value != null ? String(value).length : innerLength

  const textarea = (
    <textarea
      data-slot="textarea"
      maxLength={maxLength}
      value={value}
      defaultValue={defaultValue}
      onChange={(e) => {
        if (value == null) setInnerLength(e.target.value.length)
        onChange?.(e)
      }}
      className={cn(
        inputBaseClasses,
        "h-auto min-h-[104px] resize-y py-3 leading-normal",
        autoResize && "max-h-[320px] resize-none field-sizing-content",
        className
      )}
      {...props}
    />
  )

  if (!showCount || maxLength == null) return textarea

  const atLimit = length >= maxLength
  return (
    <div data-slot="textarea-wrapper" className="flex w-full min-w-0 flex-col gap-1.5">
      {textarea}
      <span
        aria-hidden="true"
        data-slot="textarea-count"
        className={cn("self-end text-xs text-muted-foreground tabular-nums", atLimit && "font-medium text-foreground-2")}
      >
        {length}/{maxLength}
      </span>
    </div>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Textarea = withRef(TextareaImpl, "Textarea")

export { Textarea }
export type { TextareaProps }
