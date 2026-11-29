import * as React from "react"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

/**
 * Classes do campo (`.inp`) compartilhadas por Input, Textarea, NativeSelect,
 * SelectTrigger e o gatilho do DatePicker.
 */
const inputBaseClasses = cn(
  "flex h-11 w-full min-w-0 rounded-lg border border-border bg-surface-2 px-3.5",
  "text-[15px] leading-normal text-foreground placeholder:text-muted-foreground",
  "transition-[border-color,box-shadow,background-color] duration-150",
  "hover:border-border-strong",
  "focus-visible:border-primary focus-visible:bg-card focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
  "aria-invalid:border-destructive aria-invalid:hover:border-destructive",
  "aria-invalid:focus-visible:border-destructive aria-invalid:focus-visible:ring-ring-destructive",
  "disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:border-border"
)

/** Estado "aberto" de gatilhos (Select, DatePicker): mesmo visual do foco. */
const inputOpenClasses = cn(
  "data-[state=open]:border-primary data-[state=open]:bg-card data-[state=open]:ring-[3px] data-[state=open]:ring-ring",
  "aria-invalid:data-[state=open]:border-destructive aria-invalid:data-[state=open]:ring-ring-destructive"
)

interface InputProps extends React.ComponentProps<"input"> {
  /** Geist Mono 14px — latitude, longitude e códigos. */
  mono?: boolean
  /** Ícone de 16px à esquerda (ex.: busca). */
  leading?: React.ReactNode
  /** Sufixo à direita (ex.: "°" ou `<Kbd>⌘K</Kbd>`). */
  trailing?: React.ReactNode
  /** Classes do wrapper quando há `leading`/`trailing`. */
  wrapperClassName?: string
}

function InputImpl({ className, type = "text", mono, leading, trailing, wrapperClassName, ...props }: InputProps) {
  const input = (
    <input
      type={type}
      data-slot="input"
      className={cn(
        inputBaseClasses,
        "[&::-webkit-search-cancel-button]:appearance-none",
        mono && "font-mono text-sm",
        leading != null && "pl-[38px]",
        trailing != null && "pr-11",
        className
      )}
      {...props}
    />
  )

  if (leading == null && trailing == null) return input

  return (
    <div data-slot="input-wrapper" className={cn("relative w-full min-w-0", wrapperClassName)}>
      {leading != null ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-[13px] flex -translate-y-1/2 text-icon [&_svg]:size-4"
        >
          {leading}
        </span>
      ) : null}
      {input}
      {trailing != null ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 flex -translate-y-1/2 font-mono text-xs font-medium text-muted-foreground"
        >
          {trailing}
        </span>
      ) : null}
    </div>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Input = withRef(InputImpl, "Input")

export { Input, inputBaseClasses, inputOpenClasses }
export type { InputProps }
