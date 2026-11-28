import * as React from "react"

import { cn } from "@/lib/utils"

/** Peças de documentação que reproduzem o layout do styleguide (`.panel`, `.grp-label`, `.row`, `.spec`). */

export function Panel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-8 rounded-3xl border border-border bg-card p-7 text-foreground max-sm:p-5", className)}
      {...props}
    />
  )
}

export function Group({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <div className="mb-3.5 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase">{label}</div>
      {children}
    </div>
  )
}

export function Row({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-wrap items-center gap-3", className)} {...props} />
}

export function Grid({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4", className)} {...props} />
}

export function Spec({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("font-mono text-[11px] leading-[1.4] font-medium text-muted-foreground", className)} {...props} />
}

export function Stack({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      {children}
      <Spec>{label}</Spec>
    </div>
  )
}
