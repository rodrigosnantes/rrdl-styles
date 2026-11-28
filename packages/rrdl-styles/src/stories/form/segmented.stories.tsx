import type { Meta, StoryObj } from "@storybook/react-vite"

import { Segmented, SegmentedItem } from "@/components/ui/toggle-group"
import { Group, Panel, Spec } from "../doc"

const meta: Meta<typeof Segmented> = {
  title: "Form/Segmented",
  component: Segmented,
}
export default meta
type Story = StoryObj<typeof Segmented>

export const Padrao: Story = {
  name: "Segmented",
  render: () => (
    <Panel>
      <Group label="Escolha única">
        <Segmented defaultValue="UHE" aria-label="Tipo do empreendimento">
          <SegmentedItem value="UHE">UHE</SegmentedItem>
          <SegmentedItem value="PCH">PCH</SegmentedItem>
          <SegmentedItem value="CGH">CGH</SegmentedItem>
        </Segmented>
      </Group>
      <Group label="Desabilitado">
        <Segmented defaultValue="UHE" aria-label="Tipo (desabilitado)" disabled>
          <SegmentedItem value="UHE">UHE</SegmentedItem>
          <SegmentedItem value="PCH">PCH</SegmentedItem>
          <SegmentedItem value="CGH">CGH</SegmentedItem>
        </Segmented>
      </Group>
      <Spec>.seg · .seg button.on — não deixa desmarcar · no mobile ocupa a largura toda com colunas iguais (38px)</Spec>
    </Panel>
  ),
}
