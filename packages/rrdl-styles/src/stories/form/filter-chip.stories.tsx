import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { FilterChip } from "@/components/ui/badge"
import { Group, Panel, Row, Spec } from "../doc"

const meta: Meta<typeof FilterChip> = {
  title: "Form/Filter Chip",
  component: FilterChip,
}
export default meta
type Story = StoryObj<typeof FilterChip>

function FilterDemo() {
  const [f, setF] = React.useState("todas")
  const opts = [
    ["todas", "Todas"],
    ["uso", "Em uso"],
    ["pend", "Pendentes"],
    ["hist", "Histórico"],
  ]
  return (
    <Row className="gap-2">
      {opts.map(([v, l]) => (
        <FilterChip key={v} pressed={f === v} onPressedChange={() => setF(v)}>
          {l}
        </FilterChip>
      ))}
    </Row>
  )
}

export const Padrao: Story = {
  name: "Filter Chip",
  render: () => (
    <Panel>
      <Group label="Filtros (clique)">
        <FilterDemo />
      </Group>
      <Group label="Ativo inverse (navegação de seções no mobile)">
        <Row className="gap-2">
          <FilterChip pressed activeVariant="inverse">
            Geral
          </FilterChip>
          <FilterChip activeVariant="inverse">FTP</FilterChip>
          <FilterChip activeVariant="inverse">Dados hidrológicos</FilterChip>
        </Row>
      </Group>
      <Spec>.fchip · .fchip.on — 36px, aria-pressed</Spec>
    </Panel>
  ),
}
