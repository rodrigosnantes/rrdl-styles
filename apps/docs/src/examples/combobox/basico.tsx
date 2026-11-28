import * as React from "react"
import { Combobox, Field, type ComboboxOption } from "rrdl-styles"

const frameworks: ComboboxOption[] = [
  { value: "next", label: "Next.js", description: "React com rotas e SSR" },
  { value: "remix", label: "React Router", description: "Framework e roteador" },
  { value: "vite", label: "Vite", description: "SPA com build rápido" },
  { value: "astro", label: "Astro", description: "Sites de conteúdo" },
  { value: "gatsby", label: "Gatsby", description: "Descontinuado", disabled: true },
]

export default function Example() {
  const [value, setValue] = React.useState<string | undefined>("vite")
  return (
    <Field label="Framework" className="w-full max-w-xs">
      {(props) => (
        <Combobox
          {...props}
          options={frameworks}
          value={value}
          onValueChange={setValue}
          placeholder="Escolha um framework"
          searchPlaceholder="Buscar framework…"
          clearable
        />
      )}
    </Field>
  )
}
