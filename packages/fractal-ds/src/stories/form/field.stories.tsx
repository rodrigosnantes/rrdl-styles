import type { Meta, StoryObj } from "@storybook/react-vite"

import { Field, FieldGrid } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { OptionRow } from "@/components/ui/option-row"
import { Group, Panel, Spec } from "../doc"

const meta: Meta<typeof Field> = {
  title: "Form/Field",
  component: Field,
}
export default meta
type Story = StoryObj<typeof Field>

export const Anatomia: Story = {
  render: () => (
    <Panel>
      <Group label="Rótulo, controle, ajuda ou erro">
        <FieldGrid>
          <Field label="Nome" required description="Rótulo com asterisco (decorativo) + ajuda">
            <Input defaultValue="UHE PIMENTAL" />
          </Field>
          <Field label="Latitude" required error="Use um valor entre -90 e 90.">
            <Input mono defaultValue="-93,437917" />
          </Field>
        </FieldGrid>
      </Group>
      <Group label="Só o rótulo">
        <div className="flex max-w-xs flex-col gap-1.5">
          <Label htmlFor="apelido-livre">Apelido</Label>
          <Input id="apelido-livre" placeholder="Ex.: Pimental" />
        </div>
      </Group>
      <Spec>Field liga id, aria-describedby, aria-invalid e required ao controle · .label 13/500 · .help 12</Spec>
    </Panel>
  ),
}

export const Grade: Story = {
  name: "FieldGrid",
  render: () => (
    <Panel>
      <FieldGrid>
        <Field label="Cidade principal">
          <Input defaultValue="Altamira" />
        </Field>
        <Field label="Rio">
          <Input defaultValue="Xingu" />
        </Field>
        <Field label="Latitude">
          <Input mono trailing="°" defaultValue="-3,437917" />
        </Field>
        <Field label="Longitude">
          <Input mono trailing="°" defaultValue="-51,947476" />
        </Field>
      </FieldGrid>
      <Spec>grid sem breakpoint: repeat(auto-fit, minmax(min(100%, 200px), 1fr)) · redimensione a janela</Spec>
    </Panel>
  ),
}

export const LinhaDeOpcao: Story = {
  name: "OptionRow",
  render: () => (
    <Panel>
      <div className="flex flex-col gap-3.5">
        <OptionRow title="Notificações" description="O rótulo inteiro é clicável" control={<Checkbox defaultChecked />} />
        <OptionRow indent title="E-mail" control={<Checkbox defaultChecked />} />
        <OptionRow indent title="Telegram" control={<Checkbox />} />
      </div>
      <Spec>.opt-row — título 14/500, descrição 13 · filhos indentados em 30px</Spec>
    </Panel>
  ),
}
