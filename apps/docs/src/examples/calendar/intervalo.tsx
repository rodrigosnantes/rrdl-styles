import * as React from "react"
import { addDays } from "date-fns"
import { Calendar, type DateRange } from "rrdl-styles"

export default function Example() {
  const [range, setRange] = React.useState<DateRange | undefined>({ from: new Date(), to: addDays(new Date(), 6) })
  return <Calendar mode="range" selected={range} onSelect={setRange} floating />
}
