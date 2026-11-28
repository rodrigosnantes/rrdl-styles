import { Field, FieldGrid, Input } from "rrdl-styles"

export default function Example() {
  return (
    <FieldGrid className="w-full">
      <Field label="Cidade">
        <Input defaultValue="Porto Alegre" />
      </Field>
      <Field label="Estado">
        <Input defaultValue="RS" />
      </Field>
      <Field label="CEP">
        <Input mono defaultValue="90010-000" />
      </Field>
    </FieldGrid>
  )
}
