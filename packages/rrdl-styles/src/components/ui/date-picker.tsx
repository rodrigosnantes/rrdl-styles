import * as React from "react"
import { CalendarDays } from "lucide-react"
import { format, isAfter, isBefore, isSameDay } from "date-fns"
import type { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { inputBaseClasses, inputOpenClasses } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { withRef } from "@/lib/with-ref"

const DATE_FORMAT = "dd/MM/yyyy"
const PLACEHOLDER = "dd/mm/aaaa"

function formatDate(date: Date | undefined) {
  return date ? format(date, DATE_FORMAT) : undefined
}

interface TriggerProps extends Omit<React.ComponentProps<"button">, "value" | "children"> {
  display?: string
  placeholder?: string
}

/** Referência: `.inp.dp-trigger` (+ `.ph` para placeholder) */
const DatePickerTrigger = React.forwardRef<HTMLButtonElement, TriggerProps>(function DatePickerTrigger(
  { display, placeholder = PLACEHOLDER, className, id, "aria-labelledby": labelledBy, ...props },
  ref
) {
  // O nome acessível inclui o texto visível (rótulo + data), WCAG 2.5.3.
  const autoId = React.useId()
  const ownId = id ?? `dp-${autoId}`
  return (
    <button
      ref={ref}
      id={ownId}
      type="button"
      aria-labelledby={labelledBy ? `${labelledBy} ${ownId}` : undefined}
      data-slot="date-picker-trigger"
      className={cn(
        inputBaseClasses,
        inputOpenClasses,
        "cursor-pointer items-center gap-2.5 text-left tabular-nums",
        className
      )}
      {...props}
    >
      <CalendarDays size={18} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-icon" />
      <span className={cn("truncate", !display && "text-muted-foreground")}>{display ?? placeholder}</span>
    </button>
  )
})

interface BaseDatePickerProps
  extends Omit<React.ComponentProps<"button">, "value" | "onChange" | "defaultValue" | "children"> {
  placeholder?: string
  /** Data exibida inicialmente no calendário quando não há valor. */
  defaultMonth?: Date
  disabledDays?: React.ComponentProps<typeof Calendar>["disabled"]
}

interface DatePickerProps extends BaseDatePickerProps {
  value?: Date
  onValueChange?: (date: Date | undefined) => void
}

/**
 * `single`: escolher o dia fecha o popover. Rodapé com "Hoje" e "Fechar".
 * Use dentro de `Field` para rótulo e mensagem de erro.
 */
function DatePickerImpl({ value, onValueChange, placeholder, defaultMonth, disabledDays, ...props }: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [month, setMonth] = React.useState<Date>(value ?? defaultMonth ?? new Date())

  const handleOpenChange = (next: boolean) => {
    if (next) setMonth(value ?? defaultMonth ?? new Date())
    setOpen(next)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <DatePickerTrigger aria-haspopup="dialog" display={formatDate(value)} placeholder={placeholder} {...props} />
      </PopoverTrigger>
      <PopoverContent className="w-auto border-0 bg-transparent p-0 shadow-none" aria-label="Escolher data">
        <Calendar
          floating
          mode="single"
          selected={value}
          month={month}
          onMonthChange={setMonth}
          disabled={disabledDays}
          onSelect={(d) => {
            onValueChange?.(d)
            setOpen(false)
          }}
          autoFocus
          footerSlot={
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  const today = new Date()
                  onValueChange?.(today)
                  setOpen(false)
                }}
              >
                Hoje
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                Fechar
              </Button>
            </>
          }
        />
      </PopoverContent>
    </Popover>
  )
}

interface DateRangePickerProps extends BaseDatePickerProps {
  value?: DateRange
  onValueChange?: (range: DateRange | undefined) => void
}

/**
 * `range`: 1º clique = início, 2º = fim. Texto "dd/mm/aaaa – dd/mm/aaaa".
 * Rodapé com dica e "Aplicar" (o valor só é confirmado ao aplicar).
 */
function DateRangePickerImpl({ value, onValueChange, placeholder, defaultMonth, disabledDays, ...props }: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState<DateRange | undefined>(value)
  const [month, setMonth] = React.useState<Date>(value?.from ?? defaultMonth ?? new Date())

  const handleOpenChange = (next: boolean) => {
    if (next) {
      setDraft(value)
      setMonth(value?.from ?? defaultMonth ?? new Date())
    }
    setOpen(next)
  }

  const display = value?.from ? `${formatDate(value.from)} – ${formatDate(value.to) ?? PLACEHOLDER}` : undefined

  const pick = (day: Date) => {
    setDraft((d) => {
      if (!d?.from || (d.from && d.to)) return { from: day, to: undefined }
      if (isBefore(day, d.from)) return { from: day, to: undefined }
      if (isSameDay(day, d.from)) return { from: day, to: day }
      return isAfter(day, d.from) ? { from: d.from, to: day } : d
    })
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <DatePickerTrigger
          aria-haspopup="dialog"
          display={display}
          placeholder={placeholder ?? `${PLACEHOLDER} – ${PLACEHOLDER}`}
          {...props}
        />
      </PopoverTrigger>
      <PopoverContent className="w-auto border-0 bg-transparent p-0 shadow-none" aria-label="Escolher período">
        <Calendar
          floating
          mode="range"
          selected={draft}
          month={month}
          onMonthChange={setMonth}
          disabled={disabledDays}
          onSelect={(_range, triggerDate) => pick(triggerDate)}
          autoFocus
          footerSlot={
            <>
              <span className="text-[13px] text-muted-foreground" aria-live="polite">
                {draft?.from && draft.to ? "Período escolhido" : draft?.from ? "Escolha a data final" : "Escolha a data inicial"}
              </span>
              <Button
                size="sm"
                disabled={!draft?.from || !draft.to}
                onClick={() => {
                  onValueChange?.(draft)
                  setOpen(false)
                }}
              >
                Aplicar
              </Button>
            </>
          }
        />
      </PopoverContent>
    </Popover>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const DatePicker = withRef(DatePickerImpl, "DatePicker")
const DateRangePicker = withRef(DateRangePickerImpl, "DateRangePicker")

export { DatePicker, DateRangePicker, DatePickerTrigger, formatDate }
export type { DatePickerProps, DateRangePickerProps, DateRange }
