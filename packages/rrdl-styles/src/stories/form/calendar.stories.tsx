import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { addDays, startOfMonth } from "date-fns"

import { Calendar } from "@/components/ui/calendar"
import { formatDate } from "@/components/ui/date-picker"
import { Panel, Row, Spec } from "../doc"

const meta: Meta<typeof Calendar> = {
  title: "Form/Calendar",
  component: Calendar,
}
export default meta
type Story = StoryObj<typeof Calendar>

function CalendarDemo() {
  const [d, setD] = React.useState<Date | undefined>()
  return (
    <Row className="items-start gap-8">
      <Calendar mode="single" selected={d} onSelect={setD} />
      <div className="text-[13px] text-muted-foreground">
        Selecionado: <strong className="text-foreground">{d ? formatDate(d) : "nenhuma data"}</strong>
      </div>
    </Row>
  )
}

export const Unico: Story = {
  name: "Seleção única",
  render: () => (
    <Panel>
      <CalendarDemo />
      <Spec>.cal · semana começa no domingo · hoje com contorno azul · selecionado preenchido</Spec>
    </Panel>
  ),
}

export const Intervalo: Story = {
  name: "Intervalo (flutuante)",
  render: () => {
    const from = addDays(startOfMonth(new Date()), 8)
    return <Calendar mode="range" selected={{ from, to: addDays(from, 11) }} floating />
  },
}
