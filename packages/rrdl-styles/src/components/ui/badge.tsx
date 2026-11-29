import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

/** Referência: `.chip`, `.chip-*` */
const badgeVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-transparent font-medium",
  {
    variants: {
      variant: {
        neutral: "bg-muted text-foreground-2",
        brand: "bg-brand-tint font-semibold text-brand-text",
        success: "bg-success-bg text-success",
        warning: "bg-warning-bg text-warning",
        destructive: "bg-destructive-bg text-destructive",
        outline: "border-border bg-transparent text-foreground-2",
        mono: "bg-muted font-mono text-foreground-2",
      },
      size: {
        md: "h-7 px-2.5 text-xs",
        /** Contador dentro de botões (ex.: "Filtros 2"). */
        sm: "h-5 px-[7px] text-xs",
      },
    },
    defaultVariants: { variant: "neutral", size: "md" },
  }
)

interface BadgeProps extends React.ComponentProps<"span">, VariantProps<typeof badgeVariants> {
  /** Bolinha de 6px na cor do texto. */
  dot?: boolean
  /** Mostra o botão X para remover. */
  onRemove?: () => void
  /** Rótulo acessível do botão remover. Padrão: "Remover {texto}". */
  removeLabel?: string
}

function BadgeImpl({ className, variant, size, dot, onRemove, removeLabel, children, ...props }: BadgeProps) {
  const label = removeLabel ?? (typeof children === "string" ? `Remover ${children}` : "Remover")
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot ? <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" /> : null}
      {children}
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={label}
          className="-mr-1 inline-flex cursor-pointer rounded-full border-0 bg-transparent p-0.5 text-inherit hover:bg-black/5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring dark:hover:bg-white/10"
        >
          <X size={14} strokeWidth={2.2} aria-hidden="true" />
        </button>
      ) : null}
    </span>
  )
}

/** Referência: `.fchip` / `.fchip.on`. Use `activeVariant="inverse"` na navegação mobile. */
const filterChipVariants = cva(
  [
    "inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5",
    "text-[13px] font-medium transition-colors duration-150",
    "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
    "disabled:cursor-not-allowed disabled:opacity-45",
  ],
  {
    variants: {
      pressed: {
        false: "border-border bg-card text-foreground-2 hover:border-border-strong hover:text-foreground",
        true: "",
      },
      activeVariant: { brand: "", inverse: "" },
    },
    compoundVariants: [
      { pressed: true, activeVariant: "brand", class: "border-brand-border bg-brand-tint font-semibold text-brand-text" },
      { pressed: true, activeVariant: "inverse", class: "border-inverse bg-inverse font-semibold text-inverse-foreground" },
    ],
    defaultVariants: { pressed: false, activeVariant: "brand" },
  }
)

interface FilterChipProps extends Omit<React.ComponentProps<"button">, "onChange"> {
  pressed?: boolean
  onPressedChange?: (pressed: boolean) => void
  activeVariant?: "brand" | "inverse"
}

function FilterChipImpl({
  className,
  pressed = false,
  onPressedChange,
  activeVariant,
  onClick,
  ...props
}: FilterChipProps) {
  return (
    <button
      type="button"
      data-slot="filter-chip"
      aria-pressed={pressed}
      data-state={pressed ? "on" : "off"}
      className={cn(filterChipVariants({ pressed, activeVariant }), className)}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) onPressedChange?.(!pressed)
      }}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Badge = withRef(BadgeImpl, "Badge")
const FilterChip = withRef(FilterChipImpl, "FilterChip")

export { Badge, badgeVariants, FilterChip, filterChipVariants }
export type { BadgeProps, FilterChipProps }
