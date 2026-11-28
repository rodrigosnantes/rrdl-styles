import * as React from "react"
import { Field, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "rrdl-styles"

export default function Example() {
  const [plano, setPlano] = React.useState("pro")
  return (
    <Field label="Plano" className="w-full max-w-xs">
      {(props) => (
        <Select value={plano} onValueChange={setPlano}>
          <SelectTrigger {...props}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="free">Gratuito</SelectItem>
            <SelectItem value="pro">Pro</SelectItem>
            <SelectItem value="team">Times</SelectItem>
            <SelectItem value="enterprise" disabled>
              Enterprise (fale com vendas)
            </SelectItem>
          </SelectContent>
        </Select>
      )}
    </Field>
  )
}
