import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { DatePicker, DatePickerTrigger, DateRangePicker, type DateRange } from "@/components/ui/date-picker"
import { Field } from "@/components/ui/field"
import { Panel, Spec } from "../doc"

const meta: Meta<typeof DatePicker> = {
  title: "Form/Date Picker",
  component: DatePicker,
}
export default meta
type Story = StoryObj<typeof DatePicker>

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4"

function SingleDemo() {
  const [d, setD] = React.useState<Date | undefined>(new Date())
  return (
    <Field label="Vigência da CAV" description="Escolher o dia fecha o calendário.">
      {(p) => <DatePicker {...p} value={d} onValueChange={setD} />}
    </Field>
  )
}

function RangeDemo() {
  const [r, setR] = React.useState<DateRange | undefined>()
  return (
    <Field label="Período" description="1º clique = início, 2º = fim, depois Aplicar.">
      {(p) => <DateRangePicker {...p} value={r} onValueChange={setR} />}
    </Field>
  )
}

export const Unica: Story = {
  name: "Data única",
  render: () => (
    <Panel>
      <div className={grid}>
        <SingleDemo />
      </div>
      <Spec>.dp-trigger · rodapé "Hoje" e "Fechar" · dd/mm/aaaa</Spec>
    </Panel>
  ),
}

export const Periodo: Story = {
  name: "Período",
  render: () => (
    <Panel>
      <div className={grid}>
        <RangeDemo />
      </div>
      <Spec>dd/mm/aaaa – dd/mm/aaaa · .day.rs / .day.re / .day.inrange</Spec>
    </Panel>
  ),
}

export const Estados: Story = {
  render: () => (
    <Panel>
      <div className={grid}>
        <Field label="Data vazia">{(p) => <DatePicker {...p} />}</Field>
        <Field label="Data inválida" error="Essa data não existe.">
          {(p) => <DatePickerTrigger {...p} display="31/02/2026" />}
        </Field>
        <Field label="Desabilitado">{(p) => <DatePicker {...p} value={new Date(2025, 3, 4)} disabled />}</Field>
      </div>
    </Panel>
  ),
}
