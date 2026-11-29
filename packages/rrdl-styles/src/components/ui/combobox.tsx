import * as React from "react"
import { Check, ChevronDown, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import { inputBaseClasses, inputOpenClasses } from "@/components/ui/input"
import { Popover, PopoverAnchor, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { withRef } from "@/lib/with-ref"

interface ComboboxOption {
  value: string
  label: string
  /** Texto de apoio (13px) abaixo do rótulo; também entra na busca. */
  description?: string
  /** Agrupa as opções sob um título em Overline. */
  group?: string
  /** Palavras extras para a busca (ex.: siglas). */
  keywords?: string[]
  disabled?: boolean
}

interface ComboboxBaseProps {
  options: ComboboxOption[]
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: React.ReactNode
  /** Mostra um Spinner no lugar da lista (opções carregando). */
  loading?: boolean
  disabled?: boolean
  /** Atributos vindos do `Field` (id, aria-*). */
  id?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean | "true" | "false"
  "aria-label"?: string
  required?: boolean
  className?: string
  /** Avisa quando o texto de busca muda (para carregar opções do servidor). */
  onSearchChange?: (search: string) => void
  /** Desliga o filtro interno (use com `onSearchChange` quando o servidor já filtra). */
  shouldFilter?: boolean
}

interface ComboboxProps extends ComboboxBaseProps {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string | undefined) => void
  /** Mostra o X para limpar a escolha. */
  clearable?: boolean
}

interface MultiComboboxProps extends ComboboxBaseProps {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Quantos chips mostrar antes de resumir em "+N". Padrão: 3. */
  maxVisible?: number
}

/** Controlado quando a prop `value` foi passada (mesmo que seja `undefined` depois de limpar). */
function useControllable<T>(controlled: boolean, value: T | undefined, defaultValue: T, onChange?: (v: T) => void) {
  const [inner, setInner] = React.useState<T>(defaultValue)
  const current = controlled ? (value as T) : inner
  const set = (v: T) => {
    if (!controlled) setInner(v)
    onChange?.(v)
  }
  return [current, set] as const
}

function groupOptions(options: ComboboxOption[]) {
  const groups = new Map<string, ComboboxOption[]>()
  for (const o of options) {
    const key = o.group ?? ""
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(o)
  }
  return [...groups.entries()]
}

/** Lista compartilhada: busca, vazio, carregando e opções (marcada = tinta da marca + Check). */
function ComboboxList({
  options,
  isSelected,
  onPick,
  searchPlaceholder,
  emptyText,
  loading,
  onSearchChange,
  shouldFilter,
}: {
  options: ComboboxOption[]
  isSelected: (v: string) => boolean
  onPick: (o: ComboboxOption) => void
  searchPlaceholder: string
  emptyText: React.ReactNode
  loading?: boolean
  onSearchChange?: (s: string) => void
  shouldFilter?: boolean
}) {
  return (
    <Command shouldFilter={shouldFilter} loop className="rounded-[inherit] border-0 bg-transparent">
      <CommandInput placeholder={searchPlaceholder} onValueChange={onSearchChange} />
      {/* Carregando e vazio ficam fora do listbox: dentro dele só pode haver opções e grupos. */}
      {loading ? (
        <div className="flex items-center justify-center gap-2 py-8 text-[13px] text-muted-foreground" role="status">
          <Spinner className="text-icon" />
          Carregando…
        </div>
      ) : (
        <CommandEmpty>{emptyText}</CommandEmpty>
      )}
      <CommandList className={cn("max-h-[min(300px,50vh)]", (loading || options.length === 0) && "hidden")}>
        {loading ? null : (
          <>
            {groupOptions(options).map(([group, items]) => (
              <CommandGroup key={group || "_"} heading={group || undefined}>
                {items.map((o) => {
                  const selected = isSelected(o.value)
                  return (
                    <CommandItem
                      key={o.value}
                      value={`${o.label} ${o.value}`}
                      keywords={[...(o.keywords ?? []), ...(o.description ? [o.description] : [])]}
                      disabled={o.disabled}
                      onSelect={() => onPick(o)}
                      data-checked={selected || undefined}
                      className={cn(
                        "justify-between",
                        o.description && "h-auto min-h-10 py-2",
                        "data-[checked]:bg-brand-tint data-[checked]:font-semibold data-[checked]:text-brand-text",
                        "data-[checked]:data-[selected=true]:bg-brand-tint data-[checked]:data-[selected=true]:text-brand-text",
                        // Item marcado E ativo pelo teclado: anel interno para não sumir entre os marcados.
                        "data-[checked]:data-[selected=true]:shadow-[inset_0_0_0_1.5px_var(--rrdl-primary)]"
                      )}
                    >
                      <span className="min-w-0">
                        <span className="block truncate">{o.label}</span>
                        {o.description ? (
                          <span className="block truncate text-xs font-normal text-muted-foreground">{o.description}</span>
                        ) : null}
                        {selected ? <span className="sr-only">, selecionado</span> : null}
                      </span>
                      {selected ? <Check strokeWidth={2.2} aria-hidden="true" className="!text-current" /> : null}
                    </CommandItem>
                  )
                })}
              </CommandGroup>
            ))}
          </>
        )}
      </CommandList>
    </Command>
  )
}

const popoverClasses = "w-(--radix-popover-trigger-width) min-w-[220px] overflow-hidden rounded-lg p-0"

/**
 * Autocomplete de escolha única: gatilho com visual de Input/Select e lista
 * filtrável (Popover + Command). Use quando a lista é longa demais para um
 * Select (ex.: fusos horários, usinas, cidades).
 */
function ComboboxImpl(props: ComboboxProps) {
  const {
    options,
    value: valueProp,
    defaultValue,
    onValueChange,
    placeholder = "Selecione",
    searchPlaceholder = "Buscar…",
    emptyText = "Nada encontrado.",
    loading,
    disabled,
    clearable,
    className,
    id,
    "aria-labelledby": labelledBy,
    "aria-describedby": describedBy,
    "aria-invalid": invalid,
    "aria-label": ariaLabel,
    required,
    onSearchChange,
    shouldFilter,
  } = props
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = useControllable<string | undefined>("value" in props, valueProp, defaultValue, onValueChange)
  const autoId = React.useId()
  const ownId = id ?? `cb-${autoId}`
  const valueId = `${ownId}-value`
  const selected = options.find((o) => o.value === value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className={cn("relative w-full min-w-0", className)} data-slot="combobox">
        <PopoverTrigger asChild>
          <button
            id={ownId}
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-labelledby={labelledBy ? `${labelledBy} ${valueId}` : undefined}
            aria-label={labelledBy ? undefined : ariaLabel}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            aria-required={required || undefined}
            disabled={disabled}
            className={cn(
              inputBaseClasses,
              inputOpenClasses,
              "group/cb cursor-pointer items-center gap-2 text-left",
              clearable && selected ? "pr-[68px]" : "pr-10"
            )}
          >
            <span id={valueId} className={cn("min-w-0 flex-1 truncate", !selected && "text-muted-foreground")}>
              {selected?.label ?? placeholder}
            </span>
            <ChevronDown
              aria-hidden="true"
              size={16}
              strokeWidth={2}
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-icon transition-transform duration-150 group-data-[state=open]/cb:rotate-180"
            />
          </button>
        </PopoverTrigger>
        {clearable && selected && !disabled ? (
          <button
            type="button"
            aria-label={`Limpar ${selected.label}`}
            onClick={() => setValue(undefined)}
            className="absolute top-1/2 right-9 inline-flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-icon hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
          >
            <X size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <PopoverContent
        className={popoverClasses}
        sideOffset={6}
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : (ariaLabel ?? placeholder)}
      >
        <ComboboxList
          options={options}
          isSelected={(v) => v === value}
          onPick={(o) => {
            setValue(o.value === value ? undefined : o.value)
            setOpen(false)
          }}
          searchPlaceholder={searchPlaceholder}
          emptyText={emptyText}
          loading={loading}
          onSearchChange={onSearchChange}
          shouldFilter={shouldFilter}
        />
      </PopoverContent>
    </Popover>
  )
}

/**
 * Autocomplete de múltipla escolha: as escolhidas viram chips `brand`
 * removíveis dentro do campo; a lista continua aberta entre as escolhas.
 */
function MultiComboboxImpl(props: MultiComboboxProps) {
  const {
    options,
    value: valueProp,
    defaultValue = [],
    onValueChange,
    placeholder = "Selecione",
    searchPlaceholder = "Buscar…",
    emptyText = "Nada encontrado.",
    loading,
    disabled,
    maxVisible = 3,
    className,
    id,
    "aria-labelledby": labelledBy,
    "aria-describedby": describedBy,
    "aria-invalid": invalid,
    "aria-label": ariaLabel,
    required,
    onSearchChange,
    shouldFilter,
  } = props
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = useControllable<string[]>("value" in props, valueProp ?? [], defaultValue, onValueChange)
  const autoId = React.useId()
  const ownId = id ?? `mcb-${autoId}`
  const summaryId = `${ownId}-summary`
  const selected = value.map((v) => options.find((o) => o.value === v)).filter(Boolean) as ComboboxOption[]
  const visible = selected.slice(0, maxVisible)
  const hidden = selected.length - visible.length

  const toggle = (v: string) => setValue(value.includes(v) ? value.filter((x) => x !== v) : [...value, v])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <div
          data-slot="multi-combobox"
          data-state={open ? "open" : "closed"}
          data-disabled={disabled || undefined}
          role="group"
          aria-labelledby={labelledBy}
          aria-disabled={disabled || undefined}
          aria-invalid={invalid || undefined}
          className={cn(
            inputBaseClasses,
            inputOpenClasses,
            "relative h-auto min-h-11 flex-wrap items-center gap-1.5 py-[7px] pr-10 pl-2",
            "has-[:focus-visible]:border-primary has-[:focus-visible]:bg-card has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring",
            "aria-invalid:has-[:focus-visible]:border-destructive aria-invalid:has-[:focus-visible]:ring-ring-destructive",
            "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-55",
            className
          )}
        >
          {visible.map((o) => (
            <Badge
              key={o.value}
              variant="brand"
              onRemove={disabled ? undefined : () => toggle(o.value)}
              removeLabel={`Remover ${o.label}`}
            >
              {o.label}
            </Badge>
          ))}
          {hidden > 0 ? <Badge>+{hidden}</Badge> : null}
          <span id={summaryId} className="sr-only">
            {selected.length === 0
              ? "nenhum selecionado"
              : `${selected.length} ${selected.length === 1 ? "selecionado" : "selecionados"}: ${selected.map((o) => o.label).join(", ")}`}
          </span>
          <PopoverTrigger asChild>
            <button
              id={ownId}
              type="button"
              role="combobox"
              aria-expanded={open}
              aria-haspopup="listbox"
              aria-labelledby={labelledBy ? `${labelledBy} ${summaryId}` : undefined}
              aria-label={labelledBy ? undefined : ariaLabel}
              aria-describedby={describedBy}
              aria-invalid={invalid || undefined}
              aria-required={required || undefined}
              disabled={disabled}
              className="group/cb h-7 min-w-16 flex-1 cursor-pointer border-0 bg-transparent px-1.5 text-left text-[15px] text-muted-foreground outline-none disabled:cursor-not-allowed"
            >
              {selected.length === 0 ? placeholder : <span className="text-[13px]">Adicionar…</span>}
              <ChevronDown
                aria-hidden="true"
                size={16}
                strokeWidth={2}
                className="pointer-events-none absolute top-[14px] right-3.5 text-icon transition-transform duration-150 group-data-[state=open]/cb:rotate-180"
              />
            </button>
          </PopoverTrigger>
        </div>
      </PopoverAnchor>
      <PopoverContent
        className={popoverClasses}
        sideOffset={6}
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : (ariaLabel ?? placeholder)}
      >
        <ComboboxList
          options={options}
          isSelected={(v) => value.includes(v)}
          onPick={(o) => toggle(o.value)}
          searchPlaceholder={searchPlaceholder}
          emptyText={emptyText}
          loading={loading}
          onSearchChange={onSearchChange}
          shouldFilter={shouldFilter}
        />
      </PopoverContent>
    </Popover>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Combobox = withRef(ComboboxImpl, "Combobox")
const MultiCombobox = withRef(MultiComboboxImpl, "MultiCombobox")

export { Combobox, MultiCombobox }
export type { ComboboxOption, ComboboxProps, MultiComboboxProps }
