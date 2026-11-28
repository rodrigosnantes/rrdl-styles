import * as React from "react"
import { Combobox, Field, type ComboboxOption } from "rrdl-styles"

const CIDADES = ["Belo Horizonte", "Brasília", "Curitiba", "Florianópolis", "Fortaleza", "Porto Alegre", "Recife", "Salvador", "São Paulo"]

// Simula uma API: troque por fetch(`/api/cidades?q=${q}`)
function buscarCidades(q: string): Promise<ComboboxOption[]> {
  return new Promise((resolve) =>
    setTimeout(() => {
      const termo = q.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
      resolve(
        CIDADES.filter((c) => c.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().includes(termo)).map((c) => ({
          value: c,
          label: c,
        }))
      )
    }, 500)
  )
}

export default function Example() {
  const [options, setOptions] = React.useState<ComboboxOption[]>([])
  const [loading, setLoading] = React.useState(false)
  const [value, setValue] = React.useState<string>()

  const onSearch = async (q: string) => {
    if (q.trim().length < 2) return setOptions([])
    setLoading(true)
    setOptions(await buscarCidades(q))
    setLoading(false)
  }

  return (
    <Field label="Cidade" description="Digite ao menos 2 letras." className="w-full max-w-xs">
      {(props) => (
        <Combobox
          {...props}
          options={options}
          value={value}
          onValueChange={setValue}
          onSearchChange={onSearch}
          shouldFilter={false}
          loading={loading}
          placeholder="Buscar cidade"
          emptyText="Nenhuma cidade encontrada."
        />
      )}
    </Field>
  )
}
