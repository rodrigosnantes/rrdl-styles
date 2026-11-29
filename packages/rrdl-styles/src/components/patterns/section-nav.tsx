import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { BREAKPOINTS, useMediaQuery } from "@/hooks/use-media-query"
import { withRef } from "@/lib/with-ref"

interface SectionNavItem {
  value: string
  label: string
}

const setupSections: SectionNavItem[] = [
  { value: "geral", label: "Geral" },
  { value: "ftp", label: "FTP" },
  { value: "hidro", label: "Dados hidrológicos" },
  { value: "ug", label: "Unidade geradora" },
  { value: "comporta", label: "Comporta" },
  { value: "vertedor", label: "Vertedor" },
  { value: "passos", label: "Passos de comporta" },
  { value: "outras", label: "Outras estruturas" },
  { value: "simulador", label: "Simulador" },
]

interface SectionNavProps extends Omit<React.ComponentProps<typeof TabsPrimitive.Root>, "orientation"> {
  items?: SectionNavItem[]
  /** Painéis (`SectionNavContent`). */
  children?: React.ReactNode
  "aria-label"?: string
}

/**
 * Tabs verticais de 232px ao lado do conteúdo. Abaixo de 1024px vira faixa
 * horizontal rolável; abaixo de 640px, pílulas (ativa em `inverse`).
 */
function SectionNavImpl({
  items = setupSections,
  children,
  className,
  "aria-label": ariaLabel = "Seções do setup",
  ...props
}: SectionNavProps) {
  const narrow = useMediaQuery(`(max-width: ${BREAKPOINTS.sidebar - 1}px)`)
  return (
    <TabsPrimitive.Root
      data-slot="section-nav"
      orientation={narrow ? "horizontal" : "vertical"}
      className={cn("flex items-start gap-8 max-lg:flex-col max-lg:items-stretch max-lg:gap-5", className)}
      {...props}
    >
      <TabsPrimitive.List
        aria-label={ariaLabel}
        className={cn(
          "sticky top-[88px] flex w-[232px] shrink-0 flex-col gap-0.5",
          "max-lg:static max-lg:w-auto max-lg:flex-row max-lg:overflow-x-auto max-lg:p-px max-lg:scrollbar-none",
          "max-sm:-mx-4 max-sm:gap-2 max-sm:px-4"
        )}
      >
        {items.map((item) => (
          <TabsPrimitive.Trigger
            key={item.value}
            value={item.value}
            className={cn(
              "group/tab flex h-10 shrink-0 cursor-pointer items-center gap-2.5 rounded-md border-0 bg-transparent px-3 text-left",
              "text-sm font-medium whitespace-nowrap text-muted-foreground transition-[color,background-color,box-shadow] duration-150 hover:text-foreground",
              "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
              "data-[state=active]:bg-card data-[state=active]:font-semibold data-[state=active]:text-foreground",
              "data-[state=active]:shadow-[var(--rrdl-shadow-xs),0_0_0_1px_var(--rrdl-border)]",
              // mobile: FilterChip em pílula, ativo `inverse`
              "max-sm:h-11 max-sm:rounded-full max-sm:border max-sm:border-solid max-sm:border-border max-sm:bg-card max-sm:px-3.5 max-sm:text-[13px]",
              "max-sm:data-[state=active]:border-inverse max-sm:data-[state=active]:bg-inverse max-sm:data-[state=active]:text-inverse-foreground max-sm:data-[state=active]:shadow-none"
            )}
          >
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-border-strong group-data-[state=active]/tab:bg-primary max-sm:hidden"
            />
            {item.label}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {children}
    </TabsPrimitive.Root>
  )
}

function SectionNavContentImpl({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="section-nav-content"
      className={cn("min-w-0 flex-1 outline-none", className)}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const SectionNav = withRef(SectionNavImpl, "SectionNav")
const SectionNavContent = withRef(SectionNavContentImpl, "SectionNavContent")

export { SectionNav, SectionNavContent, setupSections }
export type { SectionNavProps, SectionNavItem }
