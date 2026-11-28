import type { Meta, StoryObj } from "@storybook/react-vite"

import { Spinner } from "@/components/ui/spinner"
import { Button } from "@/components/ui/button"
import { Group, Panel, Row, Spec } from "../doc"

const meta: Meta<typeof Spinner> = {
  title: "Feedback/Spinner",
  component: Spinner,
  args: { size: "md", label: "Carregando" },
  argTypes: { size: { control: "select", options: ["sm", "md", "lg", "xl"] } },
}
export default meta

export const Playground: StoryObj<typeof Spinner> = {}

export const Spinners: StoryObj = {
  name: "Tamanhos e cores",
  render: () => (
    <Panel>
      <Group label="Tamanhos">
        <Row className="gap-6">
          <Spinner size="sm" label="Carregando" />
          <Spinner size="md" label="Carregando" />
          <Spinner size="lg" label="Carregando" />
          <Spinner size="xl" label="Carregando" />
        </Row>
      </Group>
      <Group label="Cores (herda a cor do texto)">
        <Row className="gap-6">
          <Spinner size="lg" className="text-primary" label="Carregando" />
          <Spinner size="lg" className="text-icon" label="Carregando" />
          <Spinner size="lg" className="text-foreground" label="Carregando" />
        </Row>
      </Group>
      <Group label="Em uso">
        <Row className="gap-6">
          <Button loading>Salvando…</Button>
          <span className="inline-flex items-center gap-2 text-[13px] text-muted-foreground">
            <Spinner className="text-icon" />
            Carregando versões…
          </span>
        </Row>
      </Group>
      <Spec>.spin — borda 2px currentColor, lateral transparente, 0,8s · sem label é decorativo</Spec>
    </Panel>
  ),
}
