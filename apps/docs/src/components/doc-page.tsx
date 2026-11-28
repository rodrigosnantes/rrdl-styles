import * as React from "react"
import { Link, useLocation } from "react-router"
import { ArrowLeft, ArrowRight, PencilLine } from "lucide-react"
import { Badge, Skeleton, cn } from "rrdl-styles"

import { REPO_URL, findPage, neighbors, pageLoader, sectionOf } from "../lib/nav"
import { NotFound } from "./not-found"

interface TocItem {
  id: string
  title: string
  depth: number
}

/** "Nesta página": lê os títulos h2/h3 renderizados e destaca o que está visível. */
function OnThisPage({ contentRef, deps }: { contentRef: React.RefObject<HTMLElement | null>; deps: unknown }) {
  const [items, setItems] = React.useState<TocItem[]>([])
  const [active, setActive] = React.useState<string>()

  React.useEffect(() => {
    const root = contentRef.current
    if (!root) return
    const read = () => {
      const hs = Array.from(root.querySelectorAll<HTMLElement>("h2[id], h3[id]")).filter((h) => !h.closest(".not-prose"))
      setItems(hs.map((h) => ({ id: h.id, title: h.textContent ?? "", depth: h.tagName === "H2" ? 2 : 3 })))
      return hs
    }
    let hs = read()
    const mo = new MutationObserver(() => {
      hs = read()
      hs.forEach((h) => io.observe(h))
    })
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-80px 0px -65% 0px" }
    )
    hs.forEach((h) => io.observe(h))
    mo.observe(root, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [contentRef, deps])

  if (items.length === 0) return null
  return (
    <nav aria-label="Nesta página" className="text-[13px]">
      <div className="mb-2.5 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">Nesta página</div>
      <ul className="m-0 flex list-none flex-col gap-0.5 border-l border-border p-0">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              className={cn(
                "-ml-px block border-l py-1 leading-snug no-underline transition-colors",
                i.depth === 3 ? "pl-6" : "pl-3",
                active === i.id
                  ? "border-primary font-medium text-brand-text"
                  : "border-transparent text-muted-foreground hover:border-border-strong hover:text-foreground"
              )}
            >
              {i.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function PageSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Carregando página" className="flex flex-col gap-4">
      <Skeleton className="h-5 w-full max-w-[520px]" />
      <Skeleton className="h-5 w-full max-w-[460px]" />
      <Skeleton className="mt-6 h-[220px] w-full rounded-2xl" />
      <Skeleton className="h-5 w-full max-w-[560px]" />
    </div>
  )
}

type MdxContent = React.LazyExoticComponent<React.ComponentType>

/**
 * Um componente lazy por página, criado uma única vez. Criar o `React.lazy`
 * durante o render (ex.: em useMemo) faz a navegação — que roda em transição —
 * receber um lazy novo a cada tentativa e nunca concluir: a URL muda, mas o
 * conteúdo antigo fica na tela.
 */
const contentCache = new Map<string, MdxContent>()

function getContent(slug: string, loader: ReturnType<typeof pageLoader>): MdxContent | null {
  if (!loader) return null
  let content = contentCache.get(slug)
  if (!content) {
    content = React.lazy(loader)
    contentCache.set(slug, content)
  }
  return content
}

/** Página de documentação: título, descrição, conteúdo MDX, sumário e anterior/próxima. */
export function DocPage() {
  const { pathname } = useLocation()
  const slug = decodeURIComponent(pathname.replace(/^\/+|\/+$/g, ""))
  const page = findPage(slug)
  const loader = pageLoader(slug)
  const contentRef = React.useRef<HTMLDivElement>(null)

  const Content = getContent(slug, loader)

  React.useEffect(() => {
    document.title = page ? `${page.title} — rrdl-styles` : "rrdl-styles"
  }, [page])

  if (!page || !Content) return <NotFound />

  const section = sectionOf(slug)
  const { prev, next } = neighbors(slug)
  const isComponent = slug.startsWith("componentes/")

  return (
    <div className="flex gap-12 pt-10 pb-24">
      <article className="min-w-0 max-w-[780px] flex-1">
        <header className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-[13px] font-medium text-brand-link">
            {section?.title}
            {isComponent ? <Badge variant="outline" size="sm">componente</Badge> : null}
          </div>
          <h1 className="m-0 text-[36px] leading-[1.1] font-semibold tracking-[-0.03em] text-foreground max-sm:text-[30px]">
            {page.title}
          </h1>
          <p className="mt-3 mb-0 max-w-[640px] text-[17px] leading-relaxed text-foreground-2">{page.description}</p>
        </header>

        <div ref={contentRef} className="doc-prose">
          <React.Suspense key={slug} fallback={<PageSkeleton />}>
            <Content />
          </React.Suspense>
        </div>

        <footer className="mt-16 border-t border-border pt-6">
          <a
            href={`${REPO_URL}/edit/main/apps/docs/src/pages/${slug}.mdx`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground no-underline hover:text-foreground"
          >
            <PencilLine size={15} strokeWidth={1.75} aria-hidden="true" />
            Editar esta página no GitHub
          </a>
          <nav aria-label="Navegação entre páginas" className="mt-6 grid grid-cols-2 gap-3 max-sm:grid-cols-1">
            {prev ? (
              <Link
                to={`/${prev.slug}`}
                className="group/nav flex flex-col gap-1 rounded-xl border border-border bg-card px-4 py-3 no-underline transition-colors hover:border-brand-border hover:bg-brand-tint-2"
              >
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" /> Anterior
                </span>
                <span className="text-sm font-semibold text-foreground">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                to={`/${next.slug}`}
                className="group/nav flex flex-col items-end gap-1 rounded-xl border border-border bg-card px-4 py-3 text-right no-underline transition-colors hover:border-brand-border hover:bg-brand-tint-2"
              >
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  Próxima <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-foreground">{next.title}</span>
              </Link>
            ) : null}
          </nav>
        </footer>
      </article>

      <aside className="sticky top-24 hidden h-fit w-[200px] shrink-0 xl:block">
        <OnThisPage contentRef={contentRef} deps={slug} />
      </aside>
    </div>
  )
}
