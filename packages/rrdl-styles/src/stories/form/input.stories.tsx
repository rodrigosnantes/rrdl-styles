import type { Meta, StoryObj } from "@storybook/react-vite"
import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Field } from "@/components/ui/field"
import { Kbd } from "@/components/ui/kbd"
import { Panel, Spec } from "../doc"

const meta: Meta<typeof Input> = {
  title: "Form/Input",
  component: Input,
  args: { placeholder: "Ex.: Pimental", mono: false, disabled: false },
}
export default meta
type Story = StoryObj<typeof Input>

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4"

export const Playground: Story = {
  render: (args) => (
    <Field label="Apelido" description="Vazio, com placeholder" className="max-w-sm">
      <Input {...args} />
    </Field>
  ),
}

export const Estados: Story = {
  render: () => (
    <Panel>
      <div className={grid}>
        <Field label="Nome" required description="Padrão">
          <Input defaultValue="UHE PIMENTAL" />
        </Field>
        <Field label="Apelido" description="Vazio, com placeholder">
          <Input placeholder="Ex.: Pimental" />
        </Field>
        <Field label="Cidade principal" description="Hover">
          <Input defaultValue="Altamira" className="border-border-strong" />
        </Field>
        <Field label="Cidade principal" description="Foco">
          <Input defaultValue="Altamira" className="border-primary bg-card ring-[3px] ring-ring" />
        </Field>
        <Field label="Latitude" required error="Use um valor entre -90 e 90.">
          <Input mono defaultValue="-93,437917" />
        </Field>
        <Field label="Rio" description="Desabilitado">
          <Input defaultValue="Xingu" disabled />
        </Field>
      </div>
      <Spec>.inp · hover border-strong · foco border-primary + ring 3px · erro border-destructive · desabilitado 55%</Spec>
    </Panel>
  ),
}

export const IconeESufixo: Story = {
  name: "Ícone e sufixo",
  render: () => (
    <Panel>
      <div className={grid}>
        <Field label="Buscar">
          <Input type="search" placeholder="Buscar usinas, telas…" leading={<Search strokeWidth={2} />} trailing={<Kbd>⌘K</Kbd>} />
        </Field>
        <Field label="Longitude" description="Numérico (mono), com sufixo">
          <Input mono trailing="°" defaultValue="-51,947476" />
        </Field>
      </div>
      <Spec>leading: ícone 16px em left-[13px] · trailing: sufixo ou Kbd · mono: Geist Mono 14px</Spec>
    </Panel>
  ),
}
