import { useNavigate } from "react-router"
import { BookOpen, Component, Hash, Search } from "lucide-react"
import headings from "virtual:rrdl-headings"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Kbd,
  cn,
  useCommandShortcut,
} from "rrdl-styles"

import { navigation } from "../lib/nav"

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform)

/** Busca ⌘K / Ctrl+K: páginas, componentes e seções de cada página. */
export function SearchButton({ className }: { className?: string }) {
  const [open, setOpen] = useCommandShortcut()
  const navigate = useNavigate()

  const go = (to: string) => {
    setOpen(false)
    navigate(to)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-lg border border-border bg-surface-2 pr-2 pl-3 text-left text-sm text-muted-foreground",
          "transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
          className
        )}
      >
        <Search size={16} strokeWidth={2} aria-hidden="true" className="text-icon" />
        <span className="flex-1 truncate">Buscar na documentação…</span>
        <Kbd>{isMac ? "⌘K" : "Ctrl K"}</Kbd>
      </button>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Buscar na documentação"
        description="Busque guias, componentes e seções."
      >
        <CommandInput placeholder="Buscar guias, componentes, seções…" />
        <CommandEmpty>Nada encontrado.</CommandEmpty>
        <CommandList>
          {navigation.map((section) => (
            <CommandGroup key={section.title} heading={section.title}>
              {section.pages.map((p) => {
                const isGuide = p.slug.startsWith("guia/")
                return (
                  <CommandItem
                    key={p.slug}
                    value={`${p.title} ${p.slug}`}
                    keywords={[p.description, ...(p.keywords ?? [])]}
                    onSelect={() => go(`/${p.slug}`)}
                  >
                    {isGuide ? <BookOpen strokeWidth={1.75} aria-hidden="true" /> : <Component strokeWidth={1.75} aria-hidden="true" />}
                    <span className="truncate">{p.title}</span>
                    <span className="ml-auto truncate pl-3 text-xs text-muted-foreground">{section.title}</span>
                  </CommandItem>
                )
              })}
            </CommandGroup>
          ))}
          <CommandGroup heading="Seções">
            {navigation.flatMap((section) =>
              section.pages.flatMap((p) =>
                (headings[p.slug] ?? [])
                  .filter((h) => h.depth === 2)
                  .map((h) => (
                    <CommandItem
                      key={`${p.slug}#${h.id}`}
                      value={`${p.title} ${h.title} ${p.slug}#${h.id}`}
                      onSelect={() => go(`/${p.slug}#${h.id}`)}
                    >
                      <Hash strokeWidth={1.75} aria-hidden="true" />
                      <span className="truncate">{h.title}</span>
                      <span className="ml-auto truncate pl-3 text-xs text-muted-foreground">{p.title}</span>
                    </CommandItem>
                  ))
              )
            )}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
