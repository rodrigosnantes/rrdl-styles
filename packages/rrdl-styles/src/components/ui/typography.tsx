import * as React from "react"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

/** Escala tipográfica (seção 3.3). */
const typography = {
  display: "text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] max-sm:text-[30px]",
  h1: "text-[26px] leading-tight font-semibold tracking-[-0.02em]",
  h2: "text-[22px] leading-[1.2] font-semibold tracking-[-0.02em]",
  h3: "text-base leading-snug font-semibold tracking-[-0.01em]",
  body: "text-sm",
  small: "text-[13px] text-muted-foreground",
  caption: "text-xs font-medium",
  overline: "text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase",
  mono: "font-mono text-sm",
} as const

type TypographyVariant = keyof typeof typography

const defaultTag: Record<TypographyVariant, React.ElementType> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  body: "p",
  small: "p",
  caption: "span",
  overline: "div",
  mono: "span",
}

type TextProps<T extends React.ElementType = "p"> = {
  variant?: TypographyVariant
  as?: T
} & Omit<React.ComponentProps<T>, "as">

function TextImpl<T extends React.ElementType = "p">({ variant = "body", as, className, ...props }: TextProps<T>) {
  const Comp = (as ?? defaultTag[variant]) as React.ElementType
  return <Comp data-slot="text" className={cn("m-0", typography[variant], className)} {...props} />
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Text = withRef(TextImpl, "Text")

export { Text, typography }
export type { TypographyVariant, TextProps }
