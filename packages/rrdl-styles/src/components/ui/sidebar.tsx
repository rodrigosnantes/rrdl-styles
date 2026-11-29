import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { useIsBelowSidebarBreakpoint } from "@/hooks/use-media-query"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { withRef } from "@/lib/with-ref"

/** Larguras da Proposta 2. */
const SIDEBAR_WIDTH = "272px"
const SIDEBAR_WIDTH_ICON = "76px"
const SIDEBAR_STORAGE_KEY = "rrdl-sidebar"

type SidebarState = "expanded" | "collapsed"

interface SidebarContextValue {
  state: SidebarState
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  /** `true` abaixo de 1024px (gaveta). */
  isMobile: boolean
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

function useSidebar() {
  const ctx = React.useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar precisa estar dentro de <SidebarProvider>.")
  return ctx
}

interface SidebarProviderProps extends React.ComponentProps<"div"> {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Salva o estado aberto/recolhido no localStorage. */
  persist?: boolean
  /** Força o modo gaveta (útil em documentação). */
  forceMobile?: boolean
}

function SidebarProviderImpl({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  persist = false,
  forceMobile,
  className,
  style,
  children,
  ...props
}: SidebarProviderProps) {
  const below = useIsBelowSidebarBreakpoint()
  const isMobile = forceMobile ?? below
  const [openMobileRaw, setOpenMobile] = React.useState(false)
  // Ao sair do modo gaveta, a gaveta deixa de existir (estado derivado, sem efeito).
  const openMobile = isMobile && openMobileRaw
  const [inner, setInner] = React.useState(() => {
    if (persist && typeof window !== "undefined") {
      const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY)
      if (saved != null) return saved === "expanded"
    }
    return defaultOpen
  })
  const open = openProp ?? inner

  const setOpen = React.useCallback(
    (value: boolean) => {
      if (openProp === undefined) setInner(value)
      onOpenChange?.(value)
      if (persist) window.localStorage.setItem(SIDEBAR_STORAGE_KEY, value ? "expanded" : "collapsed")
    },
    [openProp, onOpenChange, persist]
  )

  const toggleSidebar = React.useCallback(() => {
    if (isMobile) setOpenMobile((o) => !o)
    else setOpen(!open)
  }, [isMobile, open, setOpen])

  const value = React.useMemo<SidebarContextValue>(
    () => ({
      state: open ? "expanded" : "collapsed",
      open,
      setOpen,
      openMobile,
      setOpenMobile,
      isMobile,
      toggleSidebar,
    }),
    [open, setOpen, openMobile, isMobile, toggleSidebar]
  )

  return (
    <SidebarContext.Provider value={value}>
      <div
        data-slot="sidebar-wrapper"
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
        className={cn("flex min-h-svh w-full bg-background", className)}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

interface SidebarProps extends React.ComponentProps<"aside"> {
  /** Título acessível da gaveta mobile. */
  mobileTitle?: string
}

/**
 * Expandida 272px, recolhida 76px (transição de 180ms), gaveta `Sheet` de 272px
 * abaixo de 1024px. Equivale ao `collapsible="icon"` do shadcn.
 */
function SidebarImpl({ className, children, mobileTitle = "Menu", ...props }: SidebarProps) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          side="left"
          data-slot="sidebar"
          data-mobile="true"
          className="w-[var(--sidebar-width)] max-w-[calc(100vw-40px)] bg-sidebar p-0 text-sidebar-foreground"
        >
          <SheetTitle className="sr-only">{mobileTitle}</SheetTitle>
          <SheetDescription className="sr-only">Navegação principal</SheetDescription>
          <div className="flex h-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <aside
      data-slot="sidebar"
      data-state={state}
      className={cn(
        "sticky top-0 flex h-svh shrink-0 flex-col overflow-hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground",
        "transition-[width] duration-[180ms] ease-out motion-reduce:transition-none",
        state === "expanded" ? "w-[var(--sidebar-width)]" : "w-[var(--sidebar-width-icon)]",
        className
      )}
      {...props}
    >
      {children}
    </aside>
  )
}

/** Coluna de conteúdo ao lado da sidebar. */
function SidebarInsetImpl({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-inset" className={cn("flex min-w-0 flex-1 flex-col", className)} {...props} />
}

function SidebarHeaderImpl({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-header" className={cn("flex h-16 shrink-0 items-center", className)} {...props} />
}

function SidebarContentImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn("flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto", className)}
      {...props}
    />
  )
}

function SidebarFooterImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn("flex shrink-0 border-t border-sidebar-border p-3", className)}
      {...props}
    />
  )
}

/** Rótulo de grupo em Overline (11/600, caixa alta, tracking 0.08em). */
function SidebarGroupLabelImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn("px-3 pt-2 pb-1.5 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase", className)}
      {...props}
    />
  )
}

function SidebarMenuImpl({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="sidebar-menu" className={cn("m-0 flex list-none flex-col gap-0.5 p-0", className)} {...props} />
}

function SidebarMenuItemImpl({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-item" className={cn("relative", className)} {...props} />
}

interface SidebarMenuButtonProps extends React.ComponentProps<"button"> {
  asChild?: boolean
  isActive?: boolean
  /** Tooltip à direita quando a sidebar está recolhida. */
  tooltip?: string
  /** `icon`: botão quadrado de 44px (modo recolhido). */
  size?: "default" | "icon"
}

/** Item de módulo: h-10 px-3 rounded-md, ícone 18px + texto 14/500. */
function SidebarMenuButtonImpl({
  asChild,
  isActive,
  tooltip,
  size = "default",
  className,
  ...props
}: SidebarMenuButtonProps) {
  const Comp = asChild ? Slot.Root : "button"
  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-active={isActive || undefined}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-md border-0 bg-transparent text-left text-sm font-medium text-foreground-2 no-underline",
        "transition-colors duration-150 hover:bg-muted hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-ring",
        "[&_svg]:size-[18px] [&_svg]:shrink-0",
        size === "default" ? "h-10 px-3 max-lg:h-11" : "mx-auto size-11 justify-center p-0",
        size === "icon" && isActive && "bg-sidebar-accent text-brand-link hover:bg-sidebar-accent hover:text-brand-link",
        className
      )}
      {...(asChild ? {} : { type: "button" as const })}
      {...props}
    />
  )
  if (!tooltip) return button
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right">{tooltip}</TooltipContent>
    </Tooltip>
  )
}

/** Lista de subitens com linha vertical de 1px à esquerda (`ml-5 pl-3`). */
function SidebarMenuSubImpl({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      className={cn("m-0 mt-0.5 ml-5 flex list-none flex-col gap-0.5 border-l border-sidebar-border p-0 pl-3", className)}
      {...props}
    />
  )
}

function SidebarMenuSubItemImpl(props: React.ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-sub-item" {...props} />
}

interface SidebarMenuSubButtonProps extends React.ComponentProps<"a"> {
  asChild?: boolean
  isActive?: boolean
}

/** Subitem h-9 13px. Ativo: `bg-sidebar-accent` + `aria-current="page"`. */
function SidebarMenuSubButtonImpl({ asChild, isActive, className, ...props }: SidebarMenuSubButtonProps) {
  const Comp = asChild ? Slot.Root : "a"
  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-active={isActive || undefined}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex h-9 w-full cursor-pointer items-center rounded-md px-3 text-[13px] text-foreground-2 no-underline",
        "transition-colors duration-150 hover:bg-muted hover:text-foreground max-lg:h-11",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-ring",
        isActive &&
          "bg-sidebar-accent font-semibold text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const SidebarProvider = withRef(SidebarProviderImpl, "SidebarProvider")
const Sidebar = withRef(SidebarImpl, "Sidebar")
const SidebarInset = withRef(SidebarInsetImpl, "SidebarInset")
const SidebarHeader = withRef(SidebarHeaderImpl, "SidebarHeader")
const SidebarContent = withRef(SidebarContentImpl, "SidebarContent")
const SidebarFooter = withRef(SidebarFooterImpl, "SidebarFooter")
const SidebarGroupLabel = withRef(SidebarGroupLabelImpl, "SidebarGroupLabel")
const SidebarMenu = withRef(SidebarMenuImpl, "SidebarMenu")
const SidebarMenuItem = withRef(SidebarMenuItemImpl, "SidebarMenuItem")
const SidebarMenuButton = withRef(SidebarMenuButtonImpl, "SidebarMenuButton")
const SidebarMenuSub = withRef(SidebarMenuSubImpl, "SidebarMenuSub")
const SidebarMenuSubItem = withRef(SidebarMenuSubItemImpl, "SidebarMenuSubItem")
const SidebarMenuSubButton = withRef(SidebarMenuSubButtonImpl, "SidebarMenuSubButton")

export {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
  SIDEBAR_WIDTH,
  SIDEBAR_WIDTH_ICON,
}
export type { SidebarProviderProps, SidebarMenuButtonProps, SidebarMenuSubButtonProps, SidebarState }
