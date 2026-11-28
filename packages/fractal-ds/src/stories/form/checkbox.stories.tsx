import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Checkbox } from "@/components/ui/checkbox"
import { OptionRow } from "@/components/ui/option-row"
import { Grid, Group, Panel, Spec } from "../doc"

const meta: Meta<typeof Checkbox> = {
  title: "Form/Checkbox",
  component: Checkbox,
  args: { disabled: false },
}
export default meta
type Story = StoryObj<typeof Checkbox>

export const Playground: Story = {
  render: (args) => <OptionRow title="Alertas por e-mail" description="Receber avisos do PAE" control={<Checkbox {...args} />} />,
}

function NotificationGroup() {
  const channels = [
    ["email", "E-mail"],
    ["telegram", "Telegram"],
    ["tarp", "Notificações TARP"],
  ] as const
  const [on, setOn] = React.useState<Record<string, boolean>>({ email: true, telegram: false, tarp: true })
  const count = channels.filter(([k]) => on[k]).length
  const parent = count === 0 ? false : count === channels.length ? true : "indeterminate"
  return (
    <div className="flex flex-col gap-3.5">
      <OptionRow
        title="Notificações"
        description="Canais que recebem alertas da usina"
        control={
          <Checkbox
            checked={parent}
            onCheckedChange={() => {
              const next = parent !== true
              setOn(Object.fromEntries(channels.map(([k]) => [k, next])))
            }}
          />
        }
      />
      {channels.map(([k, l]) => (
        <OptionRow
          key={k}
          indent
          title={l}
          control={<Checkbox checked={on[k]} onCheckedChange={(c) => setOn((s) => ({ ...s, [k]: c === true }))} />}
        />
      ))}
    </div>
  )
}

export const Estados: Story = {
  render: () => (
    <Panel>
      <Grid>
        <Group label="Estados">
          <div className="flex flex-col gap-3.5">
            <OptionRow title="Desmarcado" control={<Checkbox />} />
            <OptionRow title="Marcado" control={<Checkbox defaultChecked />} />
            <OptionRow title="Parcial" control={<Checkbox checked="indeterminate" />} />
            <OptionRow title="Foco" control={<Checkbox className="ring-[3px] ring-ring" />} />
            <OptionRow title="Desabilitado" disabled control={<Checkbox disabled />} />
            <OptionRow title="Aceito os termos" description="Obrigatório para continuar." error control={<Checkbox aria-invalid />} />
          </div>
        </Group>
        <Group label="Grupo com seleção parcial (clique)">
          <NotificationGroup />
        </Group>
      </Grid>
      <Spec>.ck · .ck.ind · .ck.err · .opt-row · .opt-row.child</Spec>
    </Panel>
  ),
}
