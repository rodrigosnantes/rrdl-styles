import { Search } from "lucide-react"
import { Field, Input, Kbd } from "rrdl-styles"

export default function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Field label="Buscar">
        <Input type="search" placeholder="Buscar projetos…" leading={<Search strokeWidth={2} />} trailing={<Kbd>Ctrl K</Kbd>} />
      </Field>
      <Field label="Rotação">
        <Input mono inputMode="numeric" defaultValue="45" trailing="°" />
      </Field>
    </div>
  )
}
