import type { Meta, StoryObj } from "@storybook/react-vite"

import { Kbd } from "@/components/ui/kbd"
import { Row } from "../doc"

const meta: Meta<typeof Kbd> = {
  title: "Data display/Kbd",
  component: Kbd,
  args: { children: "⌘K" },
}
export default meta
type Story = StoryObj<typeof Kbd>

export const Playground: Story = {}

export const Exemplos: Story = {
  render: () => (
    <Row>
      <Kbd>⌘K</Kbd>
      <Kbd>Ctrl</Kbd>
      <Kbd>E</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Enter</Kbd>
    </Row>
  ),
}
