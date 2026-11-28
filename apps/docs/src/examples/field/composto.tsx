import * as React from "react"
import { Field, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "rrdl-styles"

export default function Example() {
  const [papel, setPapel] = React.useState<string>()
  return (
    <Field label="Papel" required error={papel ? undefined : "Escolha um papel."} className="w-full max-w-sm">
      {(props) => (
        <Select value={papel} onValueChange={setPapel}>
          <SelectTrigger {...props}>
            <SelectValue placeholder="Selecione" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Administrador</SelectItem>
            <SelectItem value="editor">Editor</SelectItem>
            <SelectItem value="leitor">Leitor</SelectItem>
          </SelectContent>
        </Select>
      )}
    </Field>
  )
}
