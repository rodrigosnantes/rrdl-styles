import * as React from "react"

import { cn } from "@/lib/utils"
import { SidebarInset, SidebarProvider, type SidebarProviderProps } from "@/components/ui/sidebar"
import { AppSidebar, type AppSidebarProps } from "@/components/patterns/app-sidebar"
import { Topbar, type TopbarProps } from "@/components/patterns/topbar"
import { withRef } from "@/lib/with-ref"

interface AppShellProps extends Omit<SidebarProviderProps, "children"> {
  sidebar?: AppSidebarProps
  topbar?: TopbarProps
  children?: React.ReactNode
  contentClassName?: string
}

/**
 * Sidebar + Topbar + conteúdo (`max-w-[1240px] mx-auto px-8 pt-7 pb-[120px]`;
 * no mobile `px-4 pt-4`).
 */
function AppShellImpl({ sidebar, topbar, children, contentClassName, ...providerProps }: AppShellProps) {
  return (
    <SidebarProvider {...providerProps}>
      <AppSidebar {...sidebar} />
      <SidebarInset>
        <Topbar {...topbar} />
        <main
          id="conteudo"
          className={cn("mx-auto w-full max-w-[1240px] px-8 pt-7 pb-[120px] max-sm:px-4 max-sm:pt-4", contentClassName)}
        >
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const AppShell = withRef(AppShellImpl, "AppShell")

export { AppShell }
export type { AppShellProps }
