import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Textarea } from "@/components/ui/textarea"
import { Field } from "@/components/ui/field"
import { Panel, Spec } from "../doc"

const meta: Meta<typeof Textarea> = {
  title: "Form/Textarea",
  component: Textarea,
  args: { placeholder: "Descreva o motivo da alteração", disabled: false },
}
export default meta
type Story = StoryObj<typeof Textarea>

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4"

export const Playground: Story = {
  render: (args) => (
    <Field label="Observações" className="max-w-md">
      <Textarea {...args} />
    </Field>
  ),
}

export const Estados: Story = {
  render: () => (
    <Panel>
      <div className={grid}>
        <Field label="Observações" description="Padrão">
          <Textarea placeholder="Descreva o motivo da alteração" />
        </Field>
        <Field label="Observações" description="Foco">
          <Textarea className="border-primary bg-card ring-[3px] ring-ring" defaultValue="Altamira" />
        </Field>
        <Field label="Observações" error="Descreva o motivo em pelo menos 10 caracteres.">
          <Textarea defaultValue="Ajuste" />
        </Field>
        <Field label="Observações" description="Desabilitado">
          <Textarea disabled defaultValue="Campo bloqueado durante a sincronização." />
        </Field>
      </div>
      <Spec>textarea.inp · min-h 104px · py-3</Spec>
    </Panel>
  ),
}

function CounterDemo() {
  const [v, setV] = React.useState("")
  return (
    <Field label="Motivo da alteração" description="Aparece no histórico da usina." className="max-w-md">
      <Textarea maxLength={200} showCount value={v} onChange={(e) => setV(e.target.value)} placeholder="Descreva o motivo" />
    </Field>
  )
}

export const Contador: Story = {
  render: () => <CounterDemo />,
}

export const AutoResize: Story = {
  name: "Cresce com o texto",
  render: () => (
    <Field label="Comentário" description="Cresce até 320px (field-sizing: content)" className="max-w-md">
      <Textarea autoResize className="min-h-11" placeholder="Digite várias linhas…" />
    </Field>
  ),
}
