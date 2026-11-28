import * as React from "react"
import { FilterChip } from "rrdl-styles"

const linguagens = ["TypeScript", "Go", "Python", "Rust"]

export default function Example() {
  const [sel, setSel] = React.useState<string[]>(["TypeScript"])
  const toggle = (l: string) => setSel((s) => (s.includes(l) ? s.filter((x) => x !== l) : [...s, l]))
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Linguagens">
      {linguagens.map((l) => (
        <FilterChip key={l} pressed={sel.includes(l)} onPressedChange={() => toggle(l)}>
          {l}
        </FilterChip>
      ))}
    </div>
  )
}
