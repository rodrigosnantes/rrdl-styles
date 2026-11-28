import * as React from "react"
import { FilterPopover } from "rrdl-styles"

export default function Example() {
  const [status, setStatus] = React.useState(["aberto"])
  return (
    <FilterPopover
      title="Status"
      options={[
        { value: "aberto", label: "Aberto" },
        { value: "revisao", label: "Em revisão" },
        { value: "concluido", label: "Concluído" },
      ]}
      value={status}
      onValueChange={setStatus}
    />
  )
}
