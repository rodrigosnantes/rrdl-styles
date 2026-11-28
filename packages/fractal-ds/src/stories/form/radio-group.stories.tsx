import type { Meta, StoryObj } from "@storybook/react-vite"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { OptionRow } from "@/components/ui/option-row"
import { Panel, Spec } from "../doc"

const meta: Meta<typeof RadioGroup> = {
  title: "Form/Radio Group",
  component: RadioGroup,
}
export default meta
type Story = StoryObj<typeof RadioGroup>

export const Padrao: Story = {
  name: "Radio Group",
  render: () => (
    <Panel>
      <RadioGroup defaultValue="imediato" aria-label="Frequência dos alertas">
        <OptionRow title="Imediato" description="Cada alerta assim que acontece" control={<RadioGroupItem value="imediato" />} />
        <OptionRow title="Resumo diário" description="Um e-mail por dia" control={<RadioGroupItem value="diario" />} />
        <OptionRow title="Nunca" description="Só dentro da aplicação" control={<RadioGroupItem value="nunca" />} />
        <OptionRow title="Semanal" description="Desabilitado" disabled control={<RadioGroupItem value="semanal" disabled />} />
      </RadioGroup>
      <Spec>.rd — miolo branco de 8px quando marcado · setas do teclado trocam a opção</Spec>
    </Panel>
  ),
}
