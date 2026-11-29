import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { BREAKPOINTS, useMediaQuery } from "@/hooks/use-media-query"
import { withRef } from "@/lib/with-ref"

type TabsVariant = "underline" | "pills" | "vertical"

const TabsVariantContext = React.createContext<TabsVariant>("underline")

interface TabsProps extends React.ComponentProps<typeof TabsPrimitive.Root> {
  variant?: TabsVariant
}

/**
 * Três variantes: `underline` (seções de página), `pills` (filtros de visão) e
 * `vertical` (configurações; abaixo de 1024px vira lista horizontal rolável).
 */
function TabsImpl({ variant = "underline", orientation, className, ...props }: TabsProps) {
  const narrow = useMediaQuery(`(max-width: ${BREAKPOINTS.sidebar - 1}px)`)
  const resolvedOrientation = orientation ?? (variant === "vertical" && !narrow ? "vertical" : "horizontal")
  return (
    <TabsVariantContext.Provider value={variant}>
      <TabsPrimitive.Root
        data-slot="tabs"
        data-variant={variant}
        orientation={resolvedOrientation}
        className={cn(variant === "vertical" ? "flex gap-6 max-lg:flex-col" : "flex flex-col", className)}
        {...props}
      />
    </TabsVariantContext.Provider>
  )
}

/** Referência: `.tabs-u`, `.tabs-p`, `.tabs-v` */
const listClasses: Record<TabsVariant, string> = {
  underline: "flex gap-1 overflow-x-auto border-b border-border scrollbar-none",
  pills: "inline-flex flex-wrap gap-0.5 self-start rounded-lg bg-muted p-1",
  vertical: cn(
    "flex w-[220px] max-w-full shrink-0 flex-col gap-0.5 self-start",
    "max-lg:w-auto max-lg:max-w-full max-lg:flex-row max-lg:self-stretch max-lg:overflow-x-auto max-lg:scrollbar-none max-lg:p-px"
  ),
}

function TabsListImpl({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  const variant = React.useContext(TabsVariantContext)
  return <TabsPrimitive.List data-slot="tabs-list" className={cn(listClasses[variant], className)} {...props} />
}

/** Referência: `.tab-u`, `.tab-p`, `.tab-v` (com `.d`) */
const triggerClasses: Record<TabsVariant, string> = {
  underline: cn(
    "-mb-px inline-flex h-11 items-center gap-2 border-0 border-b-2 border-transparent bg-transparent px-3.5",
    "text-sm font-medium whitespace-nowrap text-muted-foreground",
    "hover:text-foreground data-[state=active]:border-primary data-[state=active]:font-semibold data-[state=active]:text-foreground"
  ),
  pills: cn(
    "inline-flex h-[34px] items-center rounded-[9px] border-0 bg-transparent px-3",
    "text-[13px] font-medium whitespace-nowrap text-muted-foreground hover:text-foreground",
    "data-[state=active]:bg-card data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:shadow-xs"
  ),
  vertical: cn(
    "group/tab flex h-10 shrink-0 items-center gap-2.5 rounded-md border-0 bg-transparent px-3 text-left",
    "text-sm font-medium whitespace-nowrap text-muted-foreground hover:text-foreground",
    "data-[state=active]:bg-card data-[state=active]:font-semibold data-[state=active]:text-foreground",
    "data-[state=active]:shadow-[var(--rrdl-shadow-xs),0_0_0_1px_var(--rrdl-border)]"
  ),
}

function TabsTriggerImpl({ className, children, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const variant = React.useContext(TabsVariantContext)
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "cursor-pointer transition-[color,background-color,box-shadow,border-color] duration-150",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
        "disabled:cursor-not-allowed disabled:opacity-45",
        triggerClasses[variant],
        className
      )}
      {...props}
    >
      {variant === "vertical" ? (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-border-strong group-data-[state=active]/tab:bg-primary"
        />
      ) : null}
      {children}
    </TabsPrimitive.Trigger>
  )
}

function TabsContentImpl({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("min-w-0 flex-1 outline-none focus-visible:ring-[3px] focus-visible:ring-ring", className)}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Tabs = withRef(TabsImpl, "Tabs")
const TabsList = withRef(TabsListImpl, "TabsList")
const TabsTrigger = withRef(TabsTriggerImpl, "TabsTrigger")
const TabsContent = withRef(TabsContentImpl, "TabsContent")

export { Tabs, TabsList, TabsTrigger, TabsContent }
export type { TabsProps, TabsVariant }
