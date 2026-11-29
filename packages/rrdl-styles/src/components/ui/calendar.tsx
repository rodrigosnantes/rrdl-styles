import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker, type DayButtonProps } from "react-day-picker"
import { ptBR } from "react-day-picker/locale"
import { format } from "date-fns"
import { ptBR as dateFnsPtBR } from "date-fns/locale"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { withRef } from "@/lib/with-ref"

/** Referência: `.day`, `.day.out|today|sel|inrange|rs|re` */
function CalendarDayButtonImpl({ className, day, modifiers, ...props }: DayButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  const inMiddle = modifiers.range_middle
  const isStart = modifiers.range_start
  const isEnd = modifiers.range_end
  const isSelected = modifiers.selected && !inMiddle

  return (
    <button
      ref={ref}
      data-day={day.date.toISOString().slice(0, 10)}
      className={cn(
        "flex h-10 w-full cursor-pointer items-center justify-center rounded-[10px] border-0 bg-transparent p-0",
        "font-sans text-sm text-foreground tabular-nums transition-colors duration-100 hover:bg-muted",
        "focus-visible:relative focus-visible:z-10 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
        modifiers.outside && "text-muted-foreground",
        modifiers.today && "font-semibold text-brand-link shadow-[inset_0_0_0_1.5px_var(--rrdl-primary)]",
        inMiddle && "rounded-none bg-brand-tint text-brand-text hover:bg-brand-tint",
        isSelected && "bg-primary font-semibold text-primary-foreground shadow-none hover:bg-primary",
        isStart && !isEnd && "rounded-l-[10px] rounded-r-none",
        isEnd && !isStart && "rounded-l-none rounded-r-[10px]",
        modifiers.disabled && "cursor-not-allowed opacity-45 hover:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  /** Adiciona `shadow-lg` (calendário flutuante). */
  floating?: boolean
  /** Rodapé dentro do contêiner, separado por `border-t`. Referência: `.cal-foot` */
  footerSlot?: React.ReactNode
  containerClassName?: string
}

/**
 * Calendário pt-BR, semana começando no domingo, 5 ou 6 semanas conforme o mês.
 * Referência: `.cal`, `.cal-h`, `.cal-grid`.
 */
function CalendarImpl({
  className,
  classNames,
  showOutsideDays = true,
  floating,
  footerSlot,
  containerClassName,
  formatters,
  components,
  ...props
}: CalendarProps) {
  return (
    <div
      data-slot="calendar"
      className={cn(
        "w-[324px] max-w-full rounded-2xl border border-border bg-card p-3.5 text-foreground",
        floating && "shadow-lg",
        containerClassName
      )}
    >
      <DayPicker
        locale={ptBR}
        weekStartsOn={0}
        showOutsideDays={showOutsideDays}
        className={cn("w-full", className)}
        classNames={{
          root: "w-full",
          months: "relative flex flex-col",
          month: "flex w-full flex-col",
          nav: "absolute inset-x-0 top-0 flex items-center justify-between",
          button_previous: cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "z-10"),
          button_next: cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "z-10"),
          month_caption: "mb-2 flex h-8 items-center justify-center",
          caption_label: "text-sm font-semibold capitalize",
          month_grid: "w-full table-fixed border-separate border-spacing-x-0 border-spacing-y-0.5",
          weekdays: "",
          weekday: "h-8 p-0 text-center align-middle text-xs font-medium text-muted-foreground",
          weeks: "",
          week: "",
          day: "p-0 text-center",
          hidden: "invisible",
          ...classNames,
        }}
        formatters={{
          formatCaption: (month) => format(month, "LLLL 'de' yyyy", { locale: dateFnsPtBR }),
          formatWeekdayName: (weekday) => format(weekday, "EEEEE", { locale: dateFnsPtBR }).toUpperCase(),
          ...formatters,
        }}
        components={{
          Chevron: ({ orientation, className: c }) =>
            orientation === "left" ? (
              <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" className={c} />
            ) : (
              <ChevronRight size={16} strokeWidth={2} aria-hidden="true" className={c} />
            ),
          DayButton: CalendarDayButton,
          ...components,
        }}
        {...props}
      />
      {footerSlot != null ? (
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border pt-2.5">{footerSlot}</div>
      ) : null}
    </div>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const CalendarDayButton = withRef(CalendarDayButtonImpl, "CalendarDayButton")
const Calendar = withRef(CalendarImpl, "Calendar")

export { Calendar, CalendarDayButton }
export type { CalendarProps }
