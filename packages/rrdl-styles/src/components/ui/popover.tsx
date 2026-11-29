import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"
import { ListFilter, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { OptionRow } from "@/components/ui/option-row"
import { IconButton } from "@/components/ui/tooltip"
import { withRef } from "@/lib/with-ref"
import { createOpenContext, useControllableOpen } from "@/lib/motion"
import { AnimatedFloating } from "@/lib/animated-floating"

const PopoverOpen = createOpenContext("PopoverOpen")

function PopoverImpl({ open, defaultOpen, onOpenChange, ...props }: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  const [current, setOpen] = useControllableOpen({ open, defaultOpen, onOpenChange })
  return (
    <PopoverOpen.Provider value={current}>
      <PopoverPrimitive.Root data-slot="popover" open={current} onOpenChange={setOpen} {...props} />
    </PopoverOpen.Provider>
  )
}

function PopoverTriggerImpl(props: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverAnchorImpl(props: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

function PopoverCloseImpl(props: React.ComponentProps<typeof PopoverPrimitive.Close>) {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />
}

/** Referência: `.pop` — 300px, p-4, raio 14, sombra lg, offset 8px. */
function PopoverContentImpl({
  className,
  align = "start",
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <AnimatedFloating
      open={PopoverOpen.useOpen()}
      Portal={PopoverPrimitive.Portal}
      Content={PopoverPrimitive.Content}
      originVar="--radix-popover-content-transform-origin"
      data-slot="popover-content"
      align={align}
      sideOffset={sideOffset}
      className={cn("z-50 w-[300px] max-w-[calc(100vw-32px)] rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg outline-none", className)}
      {...props}
    />
  )
}

interface FilterOption {
  value: string
  label: React.ReactNode
}

interface FilterPopoverProps {
  /** Título do painel (ex.: "Status da CAV"). */
  title: React.ReactNode
  options: FilterOption[]
  /** Valores aplicados. */
  value: string[]
  onValueChange: (value: string[]) => void
  /** Texto do botão gatilho. Padrão "Filtros". */
  triggerLabel?: React.ReactNode
  defaultOpen?: boolean
  className?: string
}

/**
 * Padrão "Filtros": cabeçalho com título e fechar, lista de Checkbox, rodapé com
 * "Limpar" e "Aplicar". O gatilho mostra a contagem num Badge `brand` de 20px.
 */
function FilterPopoverImpl({
  title,
  options,
  value,
  onValueChange,
  triggerLabel = "Filtros",
  defaultOpen,
  className,
}: FilterPopoverProps) {
  const [open, setOpen] = React.useState(defaultOpen ?? false)
  const [draft, setDraft] = React.useState<string[]>(value)

  const handleOpenChange = (next: boolean) => {
    if (next) setDraft(value)
    setOpen(next)
  }

  const toggle = (v: string, on: boolean) =>
    setDraft((d) => (on ? [...d.filter((x) => x !== v), v] : d.filter((x) => x !== v)))

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button variant="secondary" className={className}>
          <ListFilter size={16} strokeWidth={1.9} aria-hidden="true" />
          {triggerLabel}
          {value.length > 0 ? (
            <Badge variant="brand" size="sm" aria-label={`${value.length} selecionados`}>
              {value.length}
            </Badge>
          ) : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent aria-label={typeof title === "string" ? title : undefined}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-foreground">{title}</span>
          <PopoverClose asChild>
            <IconButton label="Fechar" size="icon-sm">
              <X size={16} strokeWidth={2} aria-hidden="true" />
            </IconButton>
          </PopoverClose>
        </div>
        <div className="flex flex-col gap-3">
          {options.map((o) => (
            <OptionRow
              key={o.value}
              title={o.label}
              control={
                <Checkbox
                  checked={draft.includes(o.value)}
                  onCheckedChange={(c) => toggle(o.value, c === true)}
                />
              }
            />
          ))}
        </div>
        <div className="mt-4 flex justify-between gap-2 border-t border-border pt-3">
          <Button variant="ghost" size="sm" onClick={() => setDraft([])}>
            Limpar
          </Button>
          <Button
            size="sm"
            onClick={() => {
              onValueChange(draft)
              setOpen(false)
            }}
          >
            Aplicar
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Popover = withRef(PopoverImpl, "Popover")
const PopoverTrigger = withRef(PopoverTriggerImpl, "PopoverTrigger")
const PopoverAnchor = withRef(PopoverAnchorImpl, "PopoverAnchor")
const PopoverClose = withRef(PopoverCloseImpl, "PopoverClose")
const PopoverContent = withRef(PopoverContentImpl, "PopoverContent")
const FilterPopover = withRef(FilterPopoverImpl, "FilterPopover")

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor, PopoverClose, FilterPopover }
export type { FilterPopoverProps, FilterOption }
