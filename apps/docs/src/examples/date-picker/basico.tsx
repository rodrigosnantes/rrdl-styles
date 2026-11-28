import * as React from "react"
import { DatePicker, Field } from "rrdl-styles"

export default function Example() {
  const [data, setData] = React.useState<Date | undefined>(new Date())
  return (
    <Field label="Data de entrega" className="w-full max-w-xs">
      {(props) => <DatePicker {...props} value={data} onValueChange={setData} />}
    </Field>
  )
}
