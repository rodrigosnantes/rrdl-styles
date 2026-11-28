import { Field, FieldGrid, Input, SettingsCard } from "rrdl-styles"

export default function Example() {
  return (
    <SettingsCard title="Perfil público" description="Como você aparece para outras pessoas do time." className="w-full">
      <FieldGrid>
        <Field label="Nome">
          <Input defaultValue="Marina Costa" />
        </Field>
        <Field label="Cargo">
          <Input defaultValue="Product designer" />
        </Field>
      </FieldGrid>
    </SettingsCard>
  )
}
