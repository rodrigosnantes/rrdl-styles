import * as React from "react"
import { Field, MultiCombobox, type ComboboxOption } from "rrdl-styles"

const tags: ComboboxOption[] = ["React", "TypeScript", "Tailwind", "Acessibilidade", "Design", "Testes", "Performance"].map(
  (t) => ({ value: t.toLowerCase(), label: t })
)

export default function Example() {
  const [value, setValue] = React.useState(["react", "typescript"])
  return (
    <Field label="Tags" description="A lista continua aberta entre as escolhas." className="w-full max-w-sm">
      {(props) => <MultiCombobox {...props} options={tags} value={value} onValueChange={setValue} searchPlaceholder="Buscar tag…" />}
    </Field>
  )
}
