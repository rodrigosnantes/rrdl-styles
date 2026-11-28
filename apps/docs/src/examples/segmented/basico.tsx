import * as React from "react"
import { Segmented, SegmentedItem } from "rrdl-styles"

export default function Example() {
  const [view, setView] = React.useState("semana")
  return (
    <Segmented aria-label="Período" value={view} onValueChange={setView}>
      <SegmentedItem value="dia">Dia</SegmentedItem>
      <SegmentedItem value="semana">Semana</SegmentedItem>
      <SegmentedItem value="mes">Mês</SegmentedItem>
    </Segmented>
  )
}
