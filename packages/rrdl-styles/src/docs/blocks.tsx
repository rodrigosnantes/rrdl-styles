import * as React from "react"
import { Unstyled } from "@storybook/addon-docs/blocks"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { ContourLines } from "@/components/patterns/plant-hero"

/**
 * Blocos das páginas MDX. Usam os próprios tokens e componentes do rrdl-styles
 * e ficam dentro de `Unstyled` para a tipografia do Storybook não interferir.
 */

/** Link para outra página do Storybook (funciona também no build estático em subpasta). */
export function sbHref(path: string) {
  return `./?path=${path}`
}

/* ---------- Hero ---------- */

interface HeroProps {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
}

export function Hero({ eyebrow, title, description, children }: HeroProps) {
  return (
    <Unstyled>
      <section className="relative mb-10 overflow-hidden rounded-hero border border-border bg-card px-10 py-11 text-foreground max-sm:px-6 max-sm:py-8">
        <ContourLines className="h-[300px] w-[520px] max-sm:opacity-40" />
        <div className="relative max-w-[620px]">
          {eyebrow ? (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-tint-2 px-3 py-1 text-xs font-semibold text-brand-text">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              {eyebrow}
            </div>
          ) : null}
          <h1 className="m-0 font-sans text-[44px] leading-[1.05] font-semibold tracking-[-0.035em] text-foreground max-sm:text-[32px]">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 mb-0 max-w-[560px] font-sans text-[17px] leading-relaxed text-foreground-2">{description}</p>
          ) : null}
          {children ? <div className="mt-7 flex flex-wrap gap-3">{children}</div> : null}
        </div>
      </section>
    </Unstyled>
  )
}

/* ---------- Cartões de navegação ---------- */

interface LinkCardProps {
  href: string
  icon: React.ReactNode
  title: string
  description: string
  /** Rótulo curto no canto (ex.: "12 componentes"). */
  meta?: string
}

export function LinkCard({ href, icon, title, description, meta }: LinkCardProps) {
  return (
    <a
      href={href}
      target="_top"
      className={cn(
        "group/card relative flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 font-sans text-foreground no-underline",
        "transition-[border-color,background-color] duration-150 hover:border-brand-border hover:bg-brand-tint-2 hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border bg-surface-2 text-icon transition-colors duration-150 group-hover/card:border-brand-border group-hover/card:bg-card group-hover/card:text-brand-link [&_svg]:size-[18px]"
        >
          {icon}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          size={18}
          strokeWidth={1.75}
          className="text-icon transition-transform duration-150 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-brand-link"
        />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="text-[15px] font-semibold tracking-[-0.01em]">{title}</span>
          {meta ? <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground-2">{meta}</span> : null}
        </div>
        <p className="mt-1 mb-0 text-[13px] leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </a>
  )
}

export function CardGrid({ children, min = 240 }: { children: React.ReactNode; min?: number }) {
  return (
    <Unstyled>
      <div
        className="mb-10 grid gap-3"
        style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))` }}
      >
        {children}
      </div>
    </Unstyled>
  )
}

/* ---------- Princípios / recursos ---------- */

export function Feature({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3.5 rounded-2xl border border-border bg-card p-5 font-sans">
      <span
        aria-hidden="true"
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-brand-tint text-brand-link [&_svg]:size-[18px]"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-foreground">{title}</div>
        <p className="mt-1 mb-0 text-[13px] leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  )
}

/* ---------- Avisos ---------- */

const calloutStyles = {
  info: { box: "border-brand-border bg-brand-tint-2", label: "text-brand-text", title: "Nota" },
  tip: { box: "border-success-border bg-success-bg", label: "text-success", title: "Dica" },
  warning: { box: "border-warning-border bg-warning-bg", label: "text-warning", title: "Atenção" },
  danger: { box: "border-destructive-border bg-destructive-bg", label: "text-destructive", title: "Importante" },
} as const

export function Callout({
  variant = "info",
  title,
  children,
}: {
  variant?: keyof typeof calloutStyles
  title?: string
  children: React.ReactNode
}) {
  const s = calloutStyles[variant]
  return (
    <Unstyled>
      <aside className={cn("my-6 rounded-xl border px-5 py-4 font-sans text-sm leading-relaxed text-foreground-2", s.box)}>
        <div className={cn("mb-1 text-[11px] font-semibold tracking-[0.08em] uppercase", s.label)}>{title ?? s.title}</div>
        <div className="[&_code]:rounded-[5px] [&_code]:bg-card [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-foreground [&_p]:m-0">
          {children}
        </div>
      </aside>
    </Unstyled>
  )
}

/* ---------- Passos ---------- */

export function Steps({ children }: { children: React.ReactNode }) {
  return <ol className="m-0 mt-2 mb-10 list-none p-0 [counter-reset:step]">{children}</ol>
}

/**
 * Um passo numerado. O conteúdo é MDX normal (parágrafos, blocos de código),
 * então ele fica fora do `Unstyled`; só o marcador e o título usam os tokens.
 */
export function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="relative pb-6 pl-12 [counter-increment:step] last:pb-0 before:absolute before:top-9 before:bottom-0 before:left-[15px] before:w-px before:bg-border last:before:hidden">
      <Unstyled>
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 inline-flex size-8 items-center justify-center rounded-full border border-brand-border bg-brand-tint font-sans text-[13px] font-semibold text-brand-text tabular-nums before:content-[counter(step)]"
        />
        <div className="pt-1 font-sans text-base font-semibold tracking-[-0.01em] text-foreground">{title}</div>
      </Unstyled>
      <div className="[&>*:last-child]:mb-0">{children}</div>
    </li>
  )
}
