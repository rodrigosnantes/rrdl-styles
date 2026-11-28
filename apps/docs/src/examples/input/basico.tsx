import { Field, Input } from "rrdl-styles"

export default function Example() {
  return (
    <Field label="Nome completo" className="w-full max-w-sm">
      <Input placeholder="Ex.: Marina Costa" />
    </Field>
  )
}
