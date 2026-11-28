import * as React from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router"
import { Menu, Moon, Sun } from "lucide-react"
import {
  Badge,
  BrandMark,
  IconButton,
  ScrollArea,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  cn,
  useMediaQuery,
  useTheme,
} from "rrdl-styles"

import { REPO_URL, navigation } from "../lib/nav"
import { SearchButton } from "./search"

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  return (
    <IconButton label={dark ? "Usar tema claro" : "Usar tema escuro"} onClick={toggleTheme} tooltipSide="bottom">
      {dark ? <Sun size={18} strokeWidth={1.75} aria-hidden="true" /> : <Moon size={18} strokeWidth={1.75} aria-hidden="true" />}
    </IconButton>
  )
}

/** Menu lateral: seções com rótulo em Overline e a página atual destacada. */
function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Documentação" className="flex flex-col gap-6 pb-10">
      {navigation.map((section) => (
        <div key={section.title}>
          <div className="mb-1.5 px-3 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            {section.title}
          </div>
          <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
            {section.pages.map((p) => (
              <li key={p.slug}>
                <NavLink
                  to={`/${p.slug}`}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      "flex h-8 items-center gap-2 rounded-md px-3 text-[13.5px] text-foreground-2 no-underline transition-colors max-lg:h-10",
                      "hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
                      isActive && "bg-brand-tint font-semibold text-brand-text hover:bg-brand-tint hover:text-brand-text"
                    )
                  }
                >
                  {p.title}
                  {p.badge ? (
                    <Badge variant="brand" size="sm" className="ml-auto">
                      {p.badge}
                    </Badge>
                  ) : null}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  )
}

function Header({ onOpenMenu, showMenu }: { onOpenMenu: () => void; showMenu: boolean }) {
  const { pathname } = useLocation()
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-6 max-sm:px-4">
        {showMenu ? (
          <IconButton label="Abrir menu" onClick={onOpenMenu} className="-ml-2" tooltipSide="bottom">
            <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
        ) : null}
        <Link to="/" className="flex items-center gap-2.5 text-foreground no-underline">
          <BrandMark />
          <span className="text-[15px] font-semibold tracking-[-0.01em]">rrdl-styles</span>
          <span className="sr-only">— página inicial</span>
          <Badge variant="outline" size="sm" className="max-sm:hidden">
            v0.1
          </Badge>
        </Link>
        <nav aria-label="Principal" className="ml-6 flex items-center gap-1 max-md:hidden">
          {[
            ["/guia/introducao", "Guia", "/guia"],
            ["/componentes", "Componentes", "/componentes"],
          ].map(([to, label, prefix]) => (
            <NavLink
              key={to}
              to={to}
              className={
                cn(
                  "inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-foreground-2 no-underline transition-colors hover:bg-muted hover:text-foreground",
                  "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
                  pathname.startsWith(prefix) && "bg-muted text-foreground"
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <SearchButton className="w-[260px] max-md:w-10 max-md:justify-center max-md:px-0 max-md:[&>span]:hidden max-md:[&>kbd]:hidden" />
          <IconButton label="Repositório no GitHub" asChild tooltipSide="bottom">
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              <GithubIcon />
            </a>
          </IconButton>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

/** Estrutura do site: cabeçalho, menu lateral (gaveta no mobile) e conteúdo. */
export function SiteLayout() {
  const narrow = useMediaQuery("(max-width: 1023px)")
  const [menuOpen, setMenuOpen] = React.useState(false)
  const { pathname, hash } = useLocation()
  const isHome = pathname === "/"

  React.useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="min-h-svh bg-background text-foreground">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:shadow-lg"
      >
        Pular para o conteúdo
      </a>
      <Header onOpenMenu={() => setMenuOpen(true)} showMenu={narrow && !isHome} />
      {isHome ? (
        <main id="conteudo">
          <Outlet />
        </main>
      ) : (
        <div className="mx-auto flex max-w-[1440px] gap-10 px-6 max-sm:px-4">
          {!narrow ? (
            <aside className="sticky top-16 h-[calc(100svh-64px)] w-[244px] shrink-0">
              <ScrollArea className="h-full" viewportClassName="pt-8 pr-3">
                <SidebarNav />
              </ScrollArea>
            </aside>
          ) : (
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetContent side="left" className="w-[300px] p-0">
                <SheetTitle className="sr-only">Menu da documentação</SheetTitle>
                <SheetDescription className="sr-only">Guias e componentes</SheetDescription>
                <ScrollArea className="h-full" viewportClassName="px-3 pt-6">
                  <SidebarNav onNavigate={() => setMenuOpen(false)} />
                </ScrollArea>
              </SheetContent>
            </Sheet>
          )}
          <main id="conteudo" className="min-w-0 flex-1">
            <Outlet />
          </main>
        </div>
      )}
    </div>
  )
}
