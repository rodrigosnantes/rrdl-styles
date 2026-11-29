import * as React from "react"
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

/**
 * Navegação horizontal com painéis (sites, portais, cabeçalhos de módulo).
 * Dentro do app, a navegação principal continua sendo a AppSidebar.
 */
function NavigationMenuImpl({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & { viewport?: boolean }) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn("group/navigation-menu relative flex max-w-max flex-1 items-center justify-center", className)}
      {...props}
    >
      {children}
      {viewport ? <NavigationMenuViewport /> : null}
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuListImpl({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("group m-0 flex flex-1 list-none items-center justify-center gap-1 p-0", className)}
      {...props}
    />
  )
}

function NavigationMenuItemImpl({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" className={cn("relative", className)} {...props} />
}

/** Gatilho e links do topo: h-10 px-3, raio 10, 14/500 `foreground-2`, hover `muted` (igual ao Button ghost). */
const navigationMenuTriggerStyle = cn(
  "group/trigger inline-flex h-10 w-max cursor-pointer items-center justify-center gap-1.5 rounded-md border-0 bg-transparent px-3",
  "text-sm font-medium text-foreground-2 no-underline transition-colors duration-150",
  "hover:bg-muted hover:text-foreground data-[state=open]:bg-muted data-[state=open]:text-foreground",
  "data-[active]:text-brand-link",
  "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
  "disabled:pointer-events-none disabled:opacity-45"
)

function NavigationMenuTriggerImpl({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle, className)}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        size={16}
        strokeWidth={2}
        className="text-icon transition-transform duration-150 group-data-[state=open]/trigger:rotate-180"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContentImpl({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "top-0 left-0 w-full p-2 md:absolute md:w-auto",
        "data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in-0 data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out-0",
        className
      )}
      {...props}
    />
  )
}

/** Painel flutuante: mesmo visual do Popover (raio 14, borda, sombra lg), 8px abaixo. */
function NavigationMenuViewportImpl({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div className="absolute top-full left-0 z-50 flex justify-center">
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "relative mt-2 h-(--radix-navigation-menu-viewport-height) w-full origin-top overflow-hidden",
          "rounded-xl border border-border bg-popover text-popover-foreground shadow-lg md:w-(--radix-navigation-menu-viewport-width)",
          "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          className
        )}
        {...props}
      />
    </div>
  )
}

/** Link dentro do painel. Ativo (`active`): tinta da marca, como a rota ativa da sidebar. */
function NavigationMenuLinkImpl({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "group/navlink flex flex-col gap-0.5 rounded-sm p-3 text-sm text-foreground-2 no-underline outline-none transition-colors duration-150",
        "hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring",
        "data-[active]:bg-brand-tint data-[active]:text-brand-text",
        className
      )}
      {...props}
    />
  )
}

interface NavigationMenuCardLinkProps extends Omit<React.ComponentProps<typeof NavigationMenuPrimitive.Link>, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
}

/** Link com ícone (quadrado 36px, como no ListItem), título 14/600 e descrição 13. */
function NavigationMenuCardLinkImpl({ title, description, icon, className, ...props }: NavigationMenuCardLinkProps) {
  return (
    <NavigationMenuLink className={cn("flex-row items-start gap-3", className)} {...props}>
      {icon != null ? (
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-muted text-icon [&_svg]:size-[18px]",
            // Ativo: mesmo ícone do ListItem em destaque.
            "group-data-[active]/navlink:border group-data-[active]/navlink:border-brand-border group-data-[active]/navlink:bg-card group-data-[active]/navlink:text-brand-link"
          )}
        >
          {icon}
        </span>
      ) : null}
      <span className="min-w-0">
        <span className="block font-semibold text-foreground group-data-[active]/navlink:text-brand-text">{title}</span>
        {description != null ? <span className="mt-0.5 block text-[13px] text-muted-foreground">{description}</span> : null}
      </span>
    </NavigationMenuLink>
  )
}

function NavigationMenuIndicatorImpl({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn("top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden", className)}
      {...props}
    >
      <div className="relative top-[60%] size-2 rotate-45 rounded-tl-sm bg-border" />
    </NavigationMenuPrimitive.Indicator>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const NavigationMenu = withRef(NavigationMenuImpl, "NavigationMenu")
const NavigationMenuList = withRef(NavigationMenuListImpl, "NavigationMenuList")
const NavigationMenuItem = withRef(NavigationMenuItemImpl, "NavigationMenuItem")
const NavigationMenuTrigger = withRef(NavigationMenuTriggerImpl, "NavigationMenuTrigger")
const NavigationMenuContent = withRef(NavigationMenuContentImpl, "NavigationMenuContent")
const NavigationMenuViewport = withRef(NavigationMenuViewportImpl, "NavigationMenuViewport")
const NavigationMenuLink = withRef(NavigationMenuLinkImpl, "NavigationMenuLink")
const NavigationMenuCardLink = withRef(NavigationMenuCardLinkImpl, "NavigationMenuCardLink")
const NavigationMenuIndicator = withRef(NavigationMenuIndicatorImpl, "NavigationMenuIndicator")

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuCardLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
}
export type { NavigationMenuCardLinkProps }
