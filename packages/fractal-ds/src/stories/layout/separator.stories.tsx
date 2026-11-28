import type { Meta, StoryObj } from "@storybook/react-vite"

import { Separator } from "@/components/ui/separator"
import { Group, Panel, Spec } from "../doc"

const meta: Meta<typeof Separator> = {
  title: "Layout/Separator",
  component: Separator,
}
export default meta

export const Separadores: StoryObj = {
  name: "Separator",
  render: () => (
    <Panel>
      <Group label="Horizontal">
        <div className="flex max-w-[420px] flex-col gap-3 text-sm text-foreground-2">
          <span>Identificação</span>
          <Separator />
          <span>Localização</span>
        </div>
      </Group>
      <Group label="Vertical">
        <div className="flex h-6 items-center gap-3 text-sm text-foreground-2">
          <span>RESOP</span>
          <Separator orientation="vertical" />
          <span>DAMS</span>
          <Separator orientation="vertical" />
          <span>SPEHC</span>
        </div>
      </Group>
      <Group label="Com texto">
        <div className="max-w-[420px]">
          <Separator label="ou" />
        </div>
      </Group>
      <Spec>1px na cor border · decorativo por padrão</Spec>
    </Panel>
  ),
}
