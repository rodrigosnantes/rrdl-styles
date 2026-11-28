import * as React from "react"
import { FilterChip } from "rrdl-styles"

const filtros = ["Todos", "Abertos", "Em revisão", "Concluídos"]

export default function Example() {
  const [ativo, setAtivo] = React.useState("Todos")
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar tarefas">
      {filtros.map((f) => (
        <FilterChip key={f} pressed={ativo === f} onPressedChange={() => setAtivo(f)}>
          {f}
        </FilterChip>
      ))}
    </div>
  )
}
