import * as React from "react"
import { Badge } from "rrdl-styles"

export default function Example() {
  const [filtros, setFiltros] = React.useState(["Status: ativo", "Time: design", "Prioridade: alta"])
  return (
    <div className="flex flex-wrap gap-2">
      {filtros.map((f) => (
        <Badge key={f} variant="brand" onRemove={() => setFiltros((s) => s.filter((x) => x !== f))} removeLabel={`Remover filtro ${f}`}>
          {f}
        </Badge>
      ))}
      {filtros.length === 0 ? <span className="text-sm text-muted-foreground">Nenhum filtro</span> : null}
    </div>
  )
}
