import { Combobox, Field, type ComboboxOption } from "rrdl-styles"

const fusos: ComboboxOption[] = [
  { value: "America/Sao_Paulo", label: "São Paulo", description: "UTC−3", group: "América do Sul", keywords: ["brasil", "brt"] },
  { value: "America/Manaus", label: "Manaus", description: "UTC−4", group: "América do Sul", keywords: ["brasil", "amazonas"] },
  { value: "America/Buenos_Aires", label: "Buenos Aires", description: "UTC−3", group: "América do Sul", keywords: ["argentina"] },
  { value: "America/New_York", label: "Nova York", description: "UTC−5", group: "América do Norte", keywords: ["eua", "est"] },
  { value: "America/Los_Angeles", label: "Los Angeles", description: "UTC−8", group: "América do Norte", keywords: ["eua", "pst"] },
  { value: "Europe/Lisbon", label: "Lisboa", description: "UTC+0", group: "Europa", keywords: ["portugal"] },
  { value: "Europe/Berlin", label: "Berlim", description: "UTC+1", group: "Europa", keywords: ["alemanha", "cet"] },
]

export default function Example() {
  return (
    <Field label="Fuso horário" description="Busque pela cidade, país ou UTC." className="w-full max-w-xs">
      {(props) => <Combobox {...props} options={fusos} defaultValue="America/Sao_Paulo" searchPlaceholder="Buscar fuso…" />}
    </Field>
  )
}
