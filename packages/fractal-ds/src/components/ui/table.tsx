import * as React from "react"

import { cn } from "@/lib/utils"

/** Contêiner com borda. Referência: `.tbl` */
function TableCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="table-card"
      className={cn("overflow-hidden rounded-2xl border border-border bg-card", className)}
      {...props}
    />
  )
}

/** Barra superior (título, busca, ação). Referência: `.tbl-bar` */
function TableToolbar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="table-toolbar"
      className={cn("flex flex-wrap items-center gap-3 border-b border-border px-4 py-3.5", className)}
      {...props}
    />
  )
}

/** Área rolável + tabela `min-w-[760px]`. Referência: `.tbl-scroll` */
function Table({ className, containerClassName, ...props }: React.ComponentProps<"table"> & { containerClassName?: string }) {
  return (
    <div data-slot="table-container" className={cn("relative w-full overflow-x-auto", containerClassName)}>
      <table data-slot="table" className={cn("w-full min-w-[760px] border-collapse text-sm", className)} {...props} />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={className} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child>td]:border-b-0", className)} {...props} />
}

/** Hover em `surface-2`; selecionada (`data-state="selected"`) em `brand-tint-2`. */
function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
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
function TableHead({ className, ...props }: React.ComponentProps<"th">) {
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
function TableCell({ className, primary, ...props }: React.ComponentProps<"td"> & { primary?: boolean }) {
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

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return <caption data-slot="table-caption" className={cn("sr-only", className)} {...props} />
}

/** Rodapé com contagem e paginação. Referência: `.tbl-foot` */
function TableFooterBar({ className, ...props }: React.ComponentProps<"div">) {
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

export {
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
