import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "radix-ui"
import {
  Activity,
  Bell,
  ChevronDown,
  Code,
  Moon,
  Mountain,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Waves,
  Wrench,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar } from "@/components/ui/avatar"
import { IconButton } from "@/components/ui/tooltip"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { useTheme } from "@/components/patterns/theme-provider"
import { withRef } from "@/lib/with-ref"

interface NavItem {
  id: string
  label: string
  href?: string
}

interface NavModule {
  id: string
  label: string
  icon: LucideIcon
  items: NavItem[]
}

/**
 * Módulos da Proposta 2. Os nomes dos grupos vêm da especificação; os subitens
 * entre colchetes são marcadores — substitua pelas rotas reais.
 */
const defaultModules: NavModule[] = [
  { id: "notificacoes", label: "Notificações", icon: Bell, items: [{ id: "notificacoes-1", label: "[Item]" }] },
  {
    id: "resop",
    label: "RESOP",
    icon: Waves,
    items: [
      { id: "operacao-reservatorio", label: "Operação de reservatório" },
      { id: "resop-2", label: "[Item]" },
    ],
  },
  { id: "dams", label: "DAMS", icon: Mountain, items: [{ id: "dams-1", label: "[Item]" }] },
  { id: "spehc", label: "SPEHC", icon: Activity, items: [{ id: "spehc-1", label: "[Item]" }] },
  { id: "ferramentas", label: "Ferramentas", icon: Wrench, items: [{ id: "ferramentas-1", label: "[Item]" }] },
  { id: "developer", label: "Developer", icon: Code, items: [{ id: "developer-1", label: "[Item]" }] },
]

/** Símbolo da marca exibido no topo da sidebar. */
function BrandMarkImpl({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex size-[30px] shrink-0 items-center justify-center rounded-[9px] bg-inverse text-inverse-foreground", className)}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <path d="M5 17 12 7h7M5 12l3.5-5H12" />
      </svg>
    </span>
  )
}

interface AppSidebarUser {
  name: string
  subtitle?: string
  initials?: string
}

interface AppSidebarProps {
  /** Nome exibido ao lado do símbolo (caixa alta, tracking 0.08em). Padrão: "RRDL". */
  brandName?: string
  /** Símbolo da marca. Padrão: `<BrandMark />`. */
  brandMark?: React.ReactNode
  modules?: NavModule[]
  /** Subitem ativo (recebe `aria-current="page"`). */
  activeItemId?: string
  user?: AppSidebarUser
  onNavigate?: (item: NavItem, module: NavModule, event: React.MouseEvent) => void
}

function findActiveModule(modules: NavModule[], activeItemId?: string) {
  return modules.find((m) => m.items.some((i) => i.id === activeItemId))?.id
}

function ThemeToggle({ tooltipSide }: { tooltipSide?: "top" | "right" }) {
  const { resolvedTheme, toggleTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  return (
    <IconButton
      label={dark ? "Usar tema claro" : "Usar tema escuro"}
      tooltipSide={tooltipSide}
      onClick={toggleTheme}
      className="shrink-0"
    >
      {dark ? <Sun size={18} strokeWidth={1.75} aria-hidden="true" /> : <Moon size={18} strokeWidth={1.75} aria-hidden="true" />}
    </IconButton>
  )
}

/** Sidebar da aplicação: 272px expandida, 76px recolhida, gaveta abaixo de 1024px. */
function AppSidebarImpl({
  brandName = "RRDL",
  brandMark = <BrandMark />,
  modules = defaultModules,
  activeItemId = "operacao-reservatorio",
  user = { name: "developer", subtitle: "Conta", initials: "D" },
  onNavigate,
}: AppSidebarProps) {
  const { state, isMobile, setOpen, setOpenMobile } = useSidebar()
  const activeModuleId = findActiveModule(modules, activeItemId)
  const [openGroups, setOpenGroups] = React.useState<string[]>(activeModuleId ? [activeModuleId] : [])
  const collapsed = state === "collapsed" && !isMobile

  const navigate = (item: NavItem, mod: NavModule, e: React.MouseEvent) => {
    onNavigate?.(item, mod, e)
    if (isMobile) setOpenMobile(false)
  }

  if (collapsed) {
    return (
      <Sidebar>
        <SidebarHeader className="justify-center">
          {brandMark}
          <span className="sr-only">{brandName}</span>
        </SidebarHeader>
        <SidebarContent className="items-center px-4 pt-2">
          <nav aria-label="Módulos" className="w-full">
            <SidebarMenu className="items-center gap-1">
              {modules.map((m) => {
                const Icon = m.icon
                const active = m.id === activeModuleId
                return (
                  <SidebarMenuItem key={m.id}>
                    <SidebarMenuButton
                      size="icon"
                      isActive={active}
                      tooltip={m.label}
                      aria-label={m.label}
                      aria-current={active ? "true" : undefined}
                      onClick={() => {
                        setOpenGroups((g) => (g.includes(m.id) ? g : [...g, m.id]))
                        setOpen(true)
                      }}
                    >
                      <Icon strokeWidth={1.75} aria-hidden="true" />
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </nav>
        </SidebarContent>
        <SidebarFooter className="flex-col items-center gap-2 px-4">
          <IconButton label="Expandir menu" tooltipSide="right" onClick={() => setOpen(true)}>
            <PanelLeftOpen size={18} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
          <ThemeToggle tooltipSide="right" />
          <Avatar size="sm" name={user.name} className="mt-1 size-[34px] text-xs">
            {user.initials ?? user.name.slice(0, 1).toUpperCase()}
          </Avatar>
        </SidebarFooter>
      </Sidebar>
    )
  }

  return (
    <Sidebar>
      <SidebarHeader className="gap-2.5 px-4">
        {brandMark}
        <span className="flex-1 text-sm font-bold tracking-[0.08em] text-foreground">{brandName}</span>
        {!isMobile ? (
          <IconButton label="Recolher menu" size="icon-sm" tooltipSide="right" onClick={() => setOpen(false)}>
            <PanelLeftClose size={18} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
        ) : null}
      </SidebarHeader>
      <SidebarContent className="px-3 pt-2 pb-4">
        <SidebarGroupLabel>Módulos</SidebarGroupLabel>
        <nav aria-label="Módulos">
          <SidebarMenu>
            {modules.map((m) => {
              const Icon = m.icon
              const active = m.id === activeModuleId
              const open = openGroups.includes(m.id)
              return (
                <CollapsiblePrimitive.Root
                  key={m.id}
                  asChild
                  open={open}
                  onOpenChange={(o) => setOpenGroups((g) => (o ? [...g, m.id] : g.filter((x) => x !== m.id)))}
                >
                  <SidebarMenuItem>
                    <CollapsiblePrimitive.Trigger asChild>
                      <SidebarMenuButton className={cn("group/mod", active && "font-semibold text-foreground")}>
                        <Icon strokeWidth={1.75} aria-hidden="true" className={cn(active && "text-primary")} />
                        <span className="flex-1 truncate">{m.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          strokeWidth={2}
                          className="!size-4 text-icon transition-transform duration-150 group-data-[state=open]/mod:rotate-180"
                        />
                      </SidebarMenuButton>
                    </CollapsiblePrimitive.Trigger>
                    <CollapsiblePrimitive.Content>
                      <SidebarMenuSub>
                        {m.items.map((item) => (
                          <SidebarMenuSubItem key={item.id}>
                            <SidebarMenuSubButton
                              href={item.href ?? "#"}
                              isActive={item.id === activeItemId}
                              onClick={(e) => navigate(item, m, e)}
                            >
                              {item.label}
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsiblePrimitive.Content>
                  </SidebarMenuItem>
                </CollapsiblePrimitive.Root>
              )
            })}
          </SidebarMenu>
        </nav>
      </SidebarContent>
      <SidebarFooter className="items-center gap-2.5">
        <Avatar size="sm" className="size-[34px] text-xs" aria-hidden="true">
          {user.initials ?? user.name.slice(0, 1).toUpperCase()}
        </Avatar>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold text-foreground">{user.name}</span>
          {user.subtitle ? <span className="block truncate text-xs text-muted-foreground">{user.subtitle}</span> : null}
        </span>
        <ThemeToggle />
      </SidebarFooter>
    </Sidebar>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const BrandMark = withRef(BrandMarkImpl, "BrandMark")
const AppSidebar = withRef(AppSidebarImpl, "AppSidebar")

export { AppSidebar, BrandMark, defaultModules }
export type { AppSidebarProps, AppSidebarUser, NavModule, NavItem }
