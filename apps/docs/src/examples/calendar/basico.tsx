import * as React from "react"
import { Calendar } from "rrdl-styles"

export default function Example() {
  const [data, setData] = React.useState<Date | undefined>(new Date())
  return <Calendar mode="single" selected={data} onSelect={setData} />
}
