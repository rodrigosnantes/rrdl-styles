import * as React from "react"
import { Link } from "react-router"
import { ArrowUpRight } from "lucide-react"
import { cn } from "rrdl-styles"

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
    <aside className={cn("my-6 rounded-xl border px-5 py-4 text-sm leading-relaxed text-foreground-2 [&>p]:my-0 [&>p+p]:mt-2", s.box)}>
      <div className={cn("mb-1 text-[11px] font-semibold tracking-[0.08em] uppercase", s.label)}>{title ?? s.title}</div>
      {children}
    </aside>
  )
}

/* ---------- Passos ---------- */

export function Steps({ children }: { children: React.ReactNode }) {
  return <ol className="not-prose my-8 list-none p-0 [counter-reset:step]">{children}</ol>
}

export function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="relative pb-8 pl-12 [counter-increment:step] last:pb-0 before:absolute before:top-9 before:bottom-1 before:left-[15px] before:w-px before:bg-border last:before:hidden">
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 inline-flex size-8 items-center justify-center rounded-full border border-brand-border bg-brand-tint text-[13px] font-semibold text-brand-text tabular-nums before:content-[counter(step)]"
      />
      <h3 className="m-0 pt-1 text-base font-semibold tracking-[-0.01em] text-foreground">{title}</h3>
      <div className="doc-prose mt-2 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">{children}</div>
    </li>
  )
}

/* ---------- Cartões ---------- */

export function CardLink({
  to,
  icon,
  title,
  children,
  external,
}: {
  to: string
  icon?: React.ReactNode
  title: string
  children?: React.ReactNode
  external?: boolean
}) {
  const className = cn(
    "group/card flex flex-col gap-2.5 rounded-2xl border border-border bg-card p-5 text-foreground no-underline",
    "transition-colors duration-150 hover:border-brand-border hover:bg-brand-tint-2",
    "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
  )
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        {icon ? (
          <span
            aria-hidden="true"
            className="inline-flex size-10 items-center justify-center rounded-[10px] border border-border bg-surface-2 text-icon transition-colors group-hover/card:border-brand-border group-hover/card:bg-card group-hover/card:text-brand-link [&_svg]:size-[18px]"
          >
            {icon}
          </span>
        ) : (
          <span className="text-[15px] font-semibold tracking-[-0.01em]">{title}</span>
        )}
        <ArrowUpRight
          aria-hidden="true"
          size={18}
          strokeWidth={1.75}
          className="shrink-0 text-icon transition-transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-brand-link"
        />
      </div>
      {icon ? <span className="text-[15px] font-semibold tracking-[-0.01em]">{title}</span> : null}
      {children ? <span className="text-[13px] leading-relaxed text-muted-foreground">{children}</span> : null}
    </>
  )
  return external ? (
    <a href={to} target="_blank" rel="noreferrer" className={className} data-plain>
      {inner}
    </a>
  ) : (
    <Link to={to} className={className} data-plain>
      {inner}
    </Link>
  )
}

export function CardGrid({ children, min = 240 }: { children: React.ReactNode; min?: number }) {
  return (
    <div className="not-prose my-6 grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${min}px), 1fr))` }}>
      {children}
    </div>
  )
}

/* ---------- Tokens ---------- */

export function Swatches({ tokens }: { tokens: [token: string, name: string, usage: string][] }) {
  return (
    <div className="not-prose my-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,170px),1fr))] gap-3">
      {tokens.map(([token, name, usage]) => (
        <div key={token} className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="h-14 border-b border-border" style={{ background: `var(--${token})` }} />
          <div className="px-3.5 py-2.5">
            <div className="text-[13px] font-semibold text-foreground">{name}</div>
            <code className="font-mono text-[11px] text-muted-foreground">--{token}</code>
            <div className="mt-0.5 text-xs leading-snug text-muted-foreground">{usage}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ---------- Lista de garantias ---------- */

export function Checklist({ items }: { items: [title: string, text: string][] }) {
  return (
    <ul className="not-prose my-6 grid list-none gap-2.5 p-0">
      {items.map(([title, text]) => (
        <li key={title} className="flex gap-3 rounded-xl border border-border bg-card px-4 py-3.5">
          <span aria-hidden="true" className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-success-bg text-success">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 5 5 9-10" />
            </svg>
          </span>
          <div>
            <div className="text-sm font-semibold text-foreground">{title}</div>
            <div className="text-[13px] leading-relaxed text-muted-foreground">{text}</div>
          </div>
        </li>
      ))}
    </ul>
  )
}
