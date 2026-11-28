import * as React from "react"
import { Link } from "react-router"
import type { MDXComponents } from "mdx/types"

import { Pre } from "./code-block"
import { Example } from "./example"
import { PropsTable } from "./props-table"
import { CardGrid, CardLink, Callout, Checklist, Step, Steps, Swatches } from "./doc-blocks"

/** Links internos ("/componentes/button") navegam sem recarregar; externos abrem em nova aba. */
function Anchor({ href = "", children, ...props }: React.ComponentProps<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    )
  }
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    )
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  )
}

/**
 * Componentes disponíveis em todo MDX sem import: os elementos HTML ganham o
 * visual da documentação e os blocos (Example, PropsTable…) ficam à mão.
 */
export const mdxComponents: MDXComponents = {
  a: Anchor,
  pre: Pre,
  Example,
  PropsTable,
  Callout,
  Steps,
  Step,
  CardGrid,
  CardLink,
  Swatches,
  Checklist,
}
