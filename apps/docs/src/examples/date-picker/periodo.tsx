import * as React from "react"
import { DateRangePicker, Field, type DateRange } from "rrdl-styles"

export default function Example() {
  const [periodo, setPeriodo] = React.useState<DateRange | undefined>()
  return (
    <Field label="Período do relatório" description="Escolha o início e o fim, depois Aplicar." className="w-full max-w-sm">
      {(props) => <DateRangePicker {...props} value={periodo} onValueChange={setPeriodo} />}
    </Field>
  )
}
