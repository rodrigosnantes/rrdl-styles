import * as React from "react"
import { Bell, Menu, Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { IconButton } from "@/components/ui/tooltip"
import { useSidebar } from "@/components/ui/sidebar"
import { withRef } from "@/lib/with-ref"

interface TopbarProps extends React.ComponentProps<"header"> {
  /** Trilha. O último item é a página atual. */
  breadcrumb?: string[]
  searchPlaceholder?: string
  onSearch?: (query: string) => void
  /** Idioma exibido ("PT"). */
  language?: string
  onLanguageClick?: () => void
  hasNotifications?: boolean
  onNotificationsClick?: () => void
}

/**
 * h-16, borda inferior, `bg-background/90`. Menu (só abaixo de 1024px), trilha
 * (some abaixo de 640px, fica só a página atual), busca com ⌘K, idioma e sino.
 */
function TopbarImpl({
  breadcrumb = ["RESOP", "Operação de reservatório"],
  searchPlaceholder = "Buscar usinas, telas…",
  onSearch,
  language = "PT",
  onLanguageClick,
  hasNotifications = true,
  onNotificationsClick,
  className,
  ...props
}: TopbarProps) {
  const { isMobile, toggleSidebar } = useSidebar()
  const searchRef = React.useRef<HTMLInputElement>(null)
  const parents = breadcrumb.slice(0, -1)
  const current = breadcrumb[breadcrumb.length - 1]

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header
      data-slot="topbar"
      className={cn(
        "sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border bg-background/90 px-8 backdrop-blur-sm max-sm:px-4",
        className
      )}
      {...props}
    >
      {isMobile ? (
        <IconButton label="Abrir menu" tooltipSide="right" onClick={toggleSidebar} className="-ml-2">
          <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
        </IconButton>
      ) : null}
      <nav aria-label="Trilha" className="min-w-0 flex-1">
        <ol className="m-0 flex list-none items-center gap-2 p-0 text-sm">
          {parents.map((p) => (
            <li key={p} className="flex items-center gap-2 text-muted-foreground max-sm:hidden">
              <span>{p}</span>
              <span aria-hidden="true">/</span>
            </li>
          ))}
          <li aria-current="page" className="truncate font-semibold text-foreground">
            {current}
          </li>
        </ol>
      </nav>
      <form
        role="search"
        className="max-sm:hidden"
        onSubmit={(e) => {
          e.preventDefault()
          onSearch?.(searchRef.current?.value ?? "")
        }}
      >
        <Input
          ref={searchRef}
          type="search"
          aria-label="Buscar"
          placeholder={searchPlaceholder}
          wrapperClassName="w-[260px]"
          className="h-10"
          leading={<Search strokeWidth={2} />}
          trailing={<Kbd>⌘K</Kbd>}
        />
      </form>
      <Button variant="ghost" size="sm" className="h-10 max-sm:h-11" aria-label={`Idioma: ${language}`} onClick={onLanguageClick}>
        {language}
      </Button>
      <span className="relative inline-flex">
        <IconButton
          label={hasNotifications ? "Notificações (há novas)" : "Notificações"}
          tooltip="Notificações"
          onClick={onNotificationsClick}
        >
          <Bell size={18} strokeWidth={1.75} aria-hidden="true" />
        </IconButton>
        {hasNotifications ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2 size-[7px] rounded-full bg-destructive-solid ring-2 ring-background"
          />
        ) : null}
      </span>
    </header>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Topbar = withRef(TopbarImpl, "Topbar")

export { Topbar }
export type { TopbarProps }
