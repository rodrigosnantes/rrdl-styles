import { ScrollArea } from "rrdl-styles"

const atividades = Array.from({ length: 30 }, (_, i) => `Deploy v2.${30 - i}.0 publicado`)

export default function Example() {
  return (
    <ScrollArea className="h-[240px] w-full max-w-sm rounded-xl border border-border bg-card" aria-label="Atividades recentes">
      <ul className="m-0 list-none p-1.5">
        {atividades.map((a) => (
          <li key={a} className="rounded-sm px-2.5 py-2 text-sm text-foreground-2 hover:bg-muted">
            {a}
          </li>
        ))}
      </ul>
    </ScrollArea>
  )
}
