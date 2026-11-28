import { OptionRow, RadioGroup, RadioGroupItem } from "rrdl-styles"

export default function Example() {
  return (
    <RadioGroup defaultValue="semanal" aria-label="Frequência do resumo">
      <OptionRow title="Diário" description="Todo dia às 8h" control={<RadioGroupItem value="diario" />} />
      <OptionRow title="Semanal" description="Toda segunda-feira" control={<RadioGroupItem value="semanal" />} />
      <OptionRow title="Nunca" description="Só dentro do app" control={<RadioGroupItem value="nunca" />} />
    </RadioGroup>
  )
}
