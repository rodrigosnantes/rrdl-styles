import { Field, FieldGrid, Input } from "rrdl-styles"

export default function Example() {
  return (
    <FieldGrid className="w-full">
      <Field label="Padrão">
        <Input defaultValue="atlas.app" />
      </Field>
      <Field label="Com erro" error="Este domínio já está em uso.">
        <Input defaultValue="atlas.app" />
      </Field>
      <Field label="Desabilitado">
        <Input defaultValue="atlas.app" disabled />
      </Field>
      <Field label="Somente leitura">
        <Input defaultValue="prj_8f2a91c" readOnly mono />
      </Field>
    </FieldGrid>
  )
}
