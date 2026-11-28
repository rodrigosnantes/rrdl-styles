import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Badge } from "@/components/ui/badge"
import { Grid, Group, Panel, Row, Spec } from "../doc"

const meta: Meta<typeof Badge> = {
  title: "Data display/Badge",
  component: Badge,
  args: { children: "UHE", variant: "brand", dot: false },
  argTypes: {
    variant: { control: "select", options: ["neutral", "brand", "success", "warning", "destructive", "outline", "mono"] },
    size: { control: "select", options: ["md", "sm"] },
  },
}
export default meta
type Story = StoryObj<typeof Badge>

export const Playground: Story = {}

export const Variantes: Story = {
  render: () => (
    <Panel>
      <Grid>
        <Group label="Etiquetas">
          <Row className="gap-2">
            <Badge variant="brand">UHE</Badge>
            <Badge>Rio Xingu</Badge>
            <Badge>Altamira, PA</Badge>
            <Badge variant="mono">America/Sao_Paulo</Badge>
            <Badge variant="outline">Rascunho</Badge>
          </Row>
        </Group>
        <Group label="Status (com bolinha)">
          <Row className="gap-2">
            <Badge variant="success" dot>
              Em uso
            </Badge>
            <Badge variant="warning" dot>
              Pendente
            </Badge>
            <Badge variant="destructive" dot>
              Erro
            </Badge>
            <Badge dot>Histórico</Badge>
          </Row>
        </Group>
      </Grid>
      <Spec>.chip · .chip-accent · .chip-ok · .chip-warn · .chip-err · .chip-outline · .chip-mono</Spec>
    </Panel>
  ),
}

function RemovableDemo() {
  const [items, setItems] = React.useState(["Estado: PA", "Tipo: UHE"])
  return (
    <Row className="gap-2">
      {items.map((i) => (
        <Badge key={i} variant="brand" onRemove={() => setItems((s) => s.filter((x) => x !== i))} removeLabel={`Remover filtro ${i}`}>
          {i}
        </Badge>
      ))}
      {items.length === 0 ? <Spec>sem filtros</Spec> : null}
    </Row>
  )
}

export const Removivel: Story = {
  name: "Removível",
  render: () => (
    <Panel>
      <RemovableDemo />
    </Panel>
  ),
}
