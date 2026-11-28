import { Field, NativeSelect } from "rrdl-styles"

export default function Example() {
  return (
    <Field label="Idioma" description="Usa o seletor do sistema — ótimo no celular." className="w-full max-w-xs">
      <NativeSelect defaultValue="pt-BR">
        <option value="pt-BR">Português (Brasil)</option>
        <option value="en">English</option>
        <option value="es">Español</option>
      </NativeSelect>
    </Field>
  )
}
