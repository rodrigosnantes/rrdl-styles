import { Field, Textarea } from "rrdl-styles"

export default function Example() {
  return (
    <Field label="Descrição" description="Explique o objetivo do projeto." className="w-full max-w-md">
      <Textarea placeholder="Escreva aqui…" />
    </Field>
  )
}
