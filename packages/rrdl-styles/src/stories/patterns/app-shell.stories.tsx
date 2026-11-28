import type { Meta, StoryObj } from "@storybook/react-vite"

import { AppShell } from "@/components/patterns/app-shell"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"

const meta: Meta<typeof AppShell> = {
  title: "Patterns/App Shell",
  tags: ["!autodocs"],
  component: AppShell,
  parameters: { layout: "fullscreen" },
}
export default meta
type Story = StoryObj<typeof AppShell>

const placeholder = (
  <Card>
    <CardTitle>[Conteúdo da página]</CardTitle>
    <CardDescription>Área de conteúdo do AppShell.</CardDescription>
  </Card>
)

export const Expandido: Story = {
  name: "Sidebar expandida (272px)",
  render: () => <AppShell>{placeholder}</AppShell>,
}

export const Recolhido: Story = {
  name: "Sidebar recolhida (76px)",
  render: () => <AppShell defaultOpen={false}>{placeholder}</AppShell>,
}

export const Gaveta: Story = {
  name: "Gaveta (< 1024px)",
  globals: { viewport: { value: "tablet1024", isRotated: false } },
  render: () => <AppShell forceMobile>{placeholder}</AppShell>,
}
