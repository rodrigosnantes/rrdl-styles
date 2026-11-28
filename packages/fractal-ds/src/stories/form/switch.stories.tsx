import type { Meta, StoryObj } from "@storybook/react-vite"

import { Switch } from "@/components/ui/switch"
import { OptionRow } from "@/components/ui/option-row"
import { useTheme } from "@/components/patterns/theme-provider"
import { Panel, Spec } from "../doc"

const meta: Meta<typeof Switch> = {
  title: "Form/Switch",
  component: Switch,
  args: { disabled: false },
}
export default meta
type Story = StoryObj<typeof Switch>

export const Playground: Story = {
  render: (args) => <OptionRow controlPosition="end" title="Alertas por e-mail" description="Receber avisos do PAE" control={<Switch {...args} />} />,
}

function DarkSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <OptionRow
      controlPosition="end"
      title="Modo escuro"
      description="Muda o tema desta página"
      control={<Switch checked={resolvedTheme === "dark"} onCheckedChange={(c) => setTheme(c ? "dark" : "light")} />}
    />
  )
}

export const Estados: Story = {
  render: () => (
    <Panel>
      <div className="flex flex-col gap-4">
        <DarkSwitch />
        <OptionRow controlPosition="end" title="Alertas por e-mail" description="Ligado" control={<Switch defaultChecked />} />
        <OptionRow controlPosition="end" title="Resumo semanal" description="Desligado" control={<Switch />} />
        <OptionRow controlPosition="end" disabled title="Sincronizar FTP" description="Desabilitado" control={<Switch disabled />} />
      </div>
      <Spec>.sw — trilho 40×24, botão de 18px, deslocamento de 16px · aplica na hora (sem botão salvar)</Spec>
    </Panel>
  ),
}
