import * as React from "react"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

/** Contêiner com borda. Referência: `.tbl` */
function TableCardImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="table-card"
      className={cn("overflow-hidden rounded-2xl border border-border bg-card", className)}
      {...props}
    />
  )
}

/** Barra superior (título, busca, ação). Referência: `.tbl-bar` */
function TableToolbarImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="table-toolbar"
      className={cn("flex flex-wrap items-center gap-3 border-b border-border px-4 py-3.5", className)}
      {...props}
    />
  )
}

/** `true` enquanto o conteúdo for mais largo que o contêiner (há rolagem horizontal). */
function useHorizontalOverflow<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const [overflowing, setOverflowing] = React.useState(false)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const check = () => setOverflowing(el.scrollWidth > el.clientWidth + 1)
    check()
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(check)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    return () => ro.disconnect()
  }, [])
  return [ref, overflowing] as const
}

interface TableProps extends React.ComponentProps<"table"> {
  containerClassName?: string
  /** Nome da área rolável, anunciado quando a tabela rola na horizontal. Padrão: "Tabela". */
  scrollLabel?: string
}

/**
 * Área rolável + tabela `min-w-[760px]`. Referência: `.tbl-scroll`.
 * Quando a tabela não cabe, a área vira focável (Tab + setas rolam), como
 * pede a WCAG para regiões roláveis sem elementos focáveis.
 */
function TableImpl({ className, containerClassName, scrollLabel = "Tabela", ...props }: TableProps) {
  const [ref, overflowing] = useHorizontalOverflow<HTMLDivElement>()
  return (
    <div
      ref={ref}
      data-slot="table-container"
      tabIndex={overflowing ? 0 : undefined}
      role={overflowing ? "region" : undefined}
      aria-label={overflowing ? scrollLabel : undefined}
      className={cn(
        "relative w-full overflow-x-auto focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-inset",
        containerClassName
      )}
    >
      <table data-slot="table" className={cn("w-full min-w-[760px] border-collapse text-sm", className)} {...props} />
    </div>
  )
}

function TableHeaderImpl({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={className} {...props} />
}

function TableBodyImpl({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child>td]:border-b-0", className)} {...props} />
}

/** Hover em `surface-2`; selecionada (`data-state="selected"`) em `brand-tint-2`. */
function TableRowImpl({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "transition-colors duration-100 [tbody>&]:hover:bg-surface-2",
        "data-[state=selected]:bg-brand-tint-2 [tbody>&]:data-[state=selected]:hover:bg-brand-tint-2",
        className
      )}
      {...props}
    />
  )
}

/** Referência: `.tbl th` */
function TableHeadImpl({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-11 border-b border-border bg-surface-2 px-4 text-left align-middle text-xs font-semibold tracking-[.04em] whitespace-nowrap text-muted-foreground uppercase",
        className
      )}
      {...props}
    />
  )
}

/** Referência: `.tbl td`. Use `primary` na primeira coluna de dado. */
function TableCellImpl({ className, primary, ...props }: React.ComponentProps<"td"> & { primary?: boolean }) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "h-[60px] border-b border-border px-4 align-middle text-sm whitespace-nowrap text-foreground-2",
        primary && "font-semibold text-foreground",
        className
      )}
      {...props}
    />
  )
}

function TableCaptionImpl({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("sr-only", className)} {...props} />
}

/** Rodapé com contagem e paginação. Referência: `.tbl-foot` */
function TableFooterBarImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="table-footer"
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-[13px] text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const TableCard = withRef(TableCardImpl, "TableCard")
const TableToolbar = withRef(TableToolbarImpl, "TableToolbar")
const Table = withRef(TableImpl, "Table")
const TableHeader = withRef(TableHeaderImpl, "TableHeader")
const TableBody = withRef(TableBodyImpl, "TableBody")
const TableRow = withRef(TableRowImpl, "TableRow")
const TableHead = withRef(TableHeadImpl, "TableHead")
const TableCell = withRef(TableCellImpl, "TableCell")
const TableCaption = withRef(TableCaptionImpl, "TableCaption")
const TableFooterBar = withRef(TableFooterBarImpl, "TableFooterBar")

export {
  useHorizontalOverflow,
  TableCard,
  TableToolbar,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  TableFooterBar,
}
export type { TableProps }
