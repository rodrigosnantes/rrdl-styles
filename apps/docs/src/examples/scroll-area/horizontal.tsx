import { ScrollArea } from "rrdl-styles"

export default function Example() {
  return (
    <ScrollArea orientation="horizontal" className="w-full rounded-xl border border-border bg-card" aria-label="Métricas por serviço">
      <div className="flex w-max gap-3 p-3">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="flex h-24 w-36 shrink-0 flex-col justify-between rounded-xl border border-border bg-surface-2 p-3">
            <span className="text-xs font-medium text-muted-foreground">Serviço {i + 1}</span>
            <span className="font-mono text-sm font-medium text-foreground">{(120 + i * 17).toLocaleString("pt-BR")} ms</span>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
