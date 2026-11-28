import * as React from "react"
import { Link } from "react-router"
import { Search } from "lucide-react"
import { Badge, EmptyState, Input } from "rrdl-styles"

import { componentCount, navigation } from "../lib/nav"

/** Índice de componentes com filtro por nome, descrição ou palavra-chave. */
export function ComponentsIndex() {
  const [q, setQ] = React.useState("")
  const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()

  React.useEffect(() => {
    document.title = "Componentes — rrdl-styles"
  }, [])

  const sections = navigation
    .filter((s) => !["Começando", "Fundamentos"].includes(s.title))
    .map((s) => ({
      ...s,
      pages: s.pages.filter((p) => !q.trim() || norm([p.title, p.description, ...(p.keywords ?? [])].join(" ")).includes(norm(q.trim()))),
    }))
    .filter((s) => s.pages.length > 0)

  return (
    <div className="pt-10 pb-24">
      <header className="mb-8 max-w-[720px]">
        <div className="mb-3 text-[13px] font-medium text-brand-link">Componentes</div>
        <h1 className="m-0 text-[36px] leading-[1.1] font-semibold tracking-[-0.03em] text-foreground">Todos os componentes</h1>
        <p className="mt-3 mb-0 text-[17px] leading-relaxed text-foreground-2">
          {componentCount} componentes com exemplos ao vivo, código para copiar e a tabela de props.
        </p>
      </header>

      <Input
        type="search"
        aria-label="Filtrar componentes"
        placeholder="Filtrar por nome ou uso (ex.: data, modal, autocomplete)"
        leading={<Search strokeWidth={2} />}
        wrapperClassName="mb-10 max-w-[480px]"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      {sections.length === 0 ? (
        <EmptyState className="py-16" title="Nenhum componente encontrado" description={`Nada corresponde a "${q}".`} />
      ) : (
        sections.map((s) => (
          <section key={s.title} aria-labelledby={`sec-${s.title}`} className="mb-12">
            <h2 id={`sec-${s.title}`} className="m-0 mb-4 flex items-center gap-2 text-lg font-semibold tracking-[-0.01em] text-foreground">
              {s.title}
              <Badge size="sm">{s.pages.length}</Badge>
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {s.pages.map((p) => (
                <Link
                  key={p.slug}
                  to={`/${p.slug}`}
                  className="flex flex-col gap-1 rounded-xl border border-border bg-card px-4 py-3.5 no-underline transition-colors hover:border-brand-border hover:bg-brand-tint-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
                >
                  <span className="text-sm font-semibold text-foreground">{p.title}</span>
                  <span className="text-[13px] leading-snug text-muted-foreground">{p.description}</span>
                </Link>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}
