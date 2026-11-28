import { Field, Textarea } from "rrdl-styles"

export default function Example() {
  return (
    <Field label="Comentário" description="Cresce com o texto até 320px." className="w-full max-w-md">
      <Textarea autoResize className="min-h-11" placeholder="Digite várias linhas…" />
    </Field>
  )
}
