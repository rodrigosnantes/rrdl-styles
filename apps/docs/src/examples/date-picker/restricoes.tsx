import * as React from "react"
import { addDays } from "date-fns"
import { DatePicker, Field } from "rrdl-styles"

export default function Example() {
  const [data, setData] = React.useState<Date>()
  const hoje = new Date()
  return (
    <Field label="Agendar para" description="Só dias úteis nos próximos 30 dias." className="w-full max-w-xs">
      {(props) => (
        <DatePicker
          {...props}
          value={data}
          onValueChange={setData}
          disabledDays={[{ before: hoje }, { after: addDays(hoje, 30) }, { dayOfWeek: [0, 6] }]}
        />
      )}
    </Field>
  )
}
