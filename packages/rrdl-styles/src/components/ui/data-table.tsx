import * as React from "react"
import { Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCard,
  TableCell,
  TableFooterBar,
  TableHead,
  TableHeader,
  TableRow,
  TableToolbar,
} from "@/components/ui/table"
import { withRef } from "@/lib/with-ref"

interface DataTableColumn<T> {
  id: string
  header: React.ReactNode
  cell: (row: T) => React.ReactNode
  align?: "left" | "right"
  /** Primeira coluna de dado: `text-foreground font-semibold`. */
  primary?: boolean
  headClassName?: string
  cellClassName?: string
}

interface DataTableEmpty {
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}

interface DataTableProps<T> {
  data: T[]
  columns: DataTableColumn<T>[]
  getRowId: (row: T) => string
  /** Nome legível da linha, usado nos `aria-label` ("Selecionar {nome}"). */
  getRowLabel?: (row: T) => string
  title?: React.ReactNode
  /** Legenda sem seleção. Padrão: "N itens". */
  countLabel?: (count: number) => string
  /** Legenda com seleção. Padrão: "N selecionado(s)". */
  selectedLabel?: (count: number) => string
  /** Habilita a coluna de checkbox (52px) com "selecionar todas". */
  selectable?: boolean
  selected?: string[]
  defaultSelected?: string[]
  onSelectedChange?: (ids: string[]) => void
  /** Habilita a busca (h-10) na barra superior. */
  searchPlaceholder?: string
  filterRow?: (row: T, query: string) => boolean
  /** Ação à direita da barra (ex.: botão primário "Enviar CAV"). */
  toolbarAction?: React.ReactNode
  /** Ações por linha, alinhadas à direita (use `IconButton size="icon-sm"`). */
  rowActions?: (row: T) => React.ReactNode
  actionsHeader?: React.ReactNode
  pageSize?: number
  empty?: DataTableEmpty
  className?: string
}

/** Tabela completa: barra, seleção, ações, estado vazio e paginação. */
function DataTableImpl<T>({
  data,
  columns,
  getRowId,
  getRowLabel,
  title,
  countLabel = (n) => (n === 1 ? "1 item" : `${n} itens`),
  selectedLabel = (n) => (n === 1 ? "1 selecionado" : `${n} selecionados`),
  selectable,
  selected: selectedProp,
  defaultSelected,
  onSelectedChange,
  searchPlaceholder,
  filterRow,
  toolbarAction,
  rowActions,
  actionsHeader = "Ações",
  pageSize = 10,
  empty,
  className,
}: DataTableProps<T>) {
  const [innerSelected, setInnerSelected] = React.useState<string[]>(defaultSelected ?? [])
  const selected = selectedProp ?? innerSelected
  const setSelected = (ids: string[]) => {
    if (selectedProp === undefined) setInnerSelected(ids)
    onSelectedChange?.(ids)
  }

  const [query, setQuery] = React.useState("")
  const [page, setPage] = React.useState(0)

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return data
    const match =
      filterRow ??
      ((row: T) => (getRowLabel ? getRowLabel(row) : JSON.stringify(row)).toLowerCase().includes(q))
    return data.filter((row) => match(row, q))
  }, [data, query, filterRow, getRowLabel])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, pageCount - 1)
  const start = safePage * pageSize
  const rows = filtered.slice(start, start + pageSize)

  const pageIds = rows.map(getRowId)
  const selectedOnPage = pageIds.filter((id) => selected.includes(id)).length
  const headerState: boolean | "indeterminate" =
    selectedOnPage === 0 ? false : selectedOnPage === pageIds.length ? true : "indeterminate"

  const toggleAll = () => {
    if (headerState === true) setSelected(selected.filter((id) => !pageIds.includes(id)))
    else setSelected([...new Set([...selected, ...pageIds])])
  }
  const toggleRow = (id: string, on: boolean) =>
    setSelected(on ? [...selected.filter((x) => x !== id), id] : selected.filter((x) => x !== id))

  const totalColumns = columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)
  const caption = selected.length > 0 ? selectedLabel(selected.length) : countLabel(data.length)
  const hasToolbar = title != null || searchPlaceholder != null || toolbarAction != null

  return (
    <TableCard className={className}>
      {hasToolbar ? (
        <TableToolbar>
          <div className="flex min-w-0 flex-[1_1_240px] flex-col">
            {title != null ? <div className="text-base font-semibold text-foreground">{title}</div> : null}
            <div className="text-[13px] text-muted-foreground" aria-live="polite">
              {caption}
            </div>
          </div>
          {searchPlaceholder != null ? (
            <Input
              type="search"
              wrapperClassName="flex-[0_1_240px]"
              className="h-10"
              leading={<Search strokeWidth={2} />}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(0)
              }}
            />
          ) : null}
          {toolbarAction}
        </TableToolbar>
      ) : null}
      <Table scrollLabel={typeof title === "string" ? title : "Tabela"}>
        <TableHeader>
          <TableRow>
            {selectable ? (
              <TableHead className="w-[52px]">
                <Checkbox
                  aria-label="Selecionar todas"
                  checked={headerState}
                  onCheckedChange={toggleAll}
                  disabled={rows.length === 0}
                  className="mt-0 align-middle"
                />
              </TableHead>
            ) : null}
            {columns.map((c) => (
              <TableHead key={c.id} className={cn(c.align === "right" && "text-right", c.headClassName)}>
                {c.header}
              </TableHead>
            ))}
            {rowActions ? <TableHead className="text-right">{actionsHeader}</TableHead> : null}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={totalColumns} className="h-40 text-center whitespace-normal">
                <div className="font-semibold text-foreground">{empty?.title ?? "Nada por aqui"}</div>
                {empty?.description != null ? (
                  <div className="mt-0.5 mb-3 text-[13px] text-muted-foreground">{empty.description}</div>
                ) : null}
                {empty?.action}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => {
              const id = getRowId(row)
              const isSelected = selected.includes(id)
              const label = getRowLabel?.(row) ?? id
              return (
                <TableRow key={id} data-state={isSelected ? "selected" : undefined} aria-selected={selectable ? isSelected : undefined}>
                  {selectable ? (
                    <TableCell>
                      <Checkbox
                        aria-label={`Selecionar ${label}`}
                        checked={isSelected}
                        onCheckedChange={(c) => toggleRow(id, c === true)}
                        className="mt-0 align-middle"
                      />
                    </TableCell>
                  ) : null}
                  {columns.map((c) => (
                    <TableCell
                      key={c.id}
                      primary={c.primary}
                      className={cn(c.align === "right" && "text-right", c.cellClassName)}
                    >
                      {c.cell(row)}
                    </TableCell>
                  ))}
                  {rowActions ? (
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-1">{rowActions(row)}</div>
                    </TableCell>
                  ) : null}
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
      {filtered.length > 0 ? (
        <TableFooterBar>
          <span>
            Mostrando {start + 1}–{start + rows.length} de {filtered.length}
          </span>
          <nav aria-label="Paginação" className="flex flex-wrap items-center gap-1.5">
            <Button variant="secondary" size="sm" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>
              Anterior
            </Button>
            {Array.from({ length: pageCount }, (_, i) => (
              <Button
                key={i}
                variant="secondary"
                size="sm"
                aria-current={i === safePage ? "page" : undefined}
                aria-label={`Página ${i + 1}`}
                onClick={() => setPage(i)}
                className="aria-[current=page]:border-primary aria-[current=page]:text-brand-link"
              >
                {i + 1}
              </Button>
            ))}
            <Button
              variant="secondary"
              size="sm"
              disabled={safePage >= pageCount - 1}
              onClick={() => setPage(safePage + 1)}
            >
              Próxima
            </Button>
          </nav>
        </TableFooterBar>
      ) : null}
    </TableCard>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const DataTable = withRef(DataTableImpl, "DataTable")

export { DataTable }
export type { DataTableProps, DataTableColumn, DataTableEmpty }
