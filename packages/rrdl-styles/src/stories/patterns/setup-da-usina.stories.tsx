import type { Meta, StoryObj } from "@storybook/react-vite"

import { PlantSetupScreen } from "@/components/patterns/plant-setup"

const meta: Meta<typeof PlantSetupScreen> = {
  title: "Patterns/Setup da usina",
  tags: ["!autodocs"],
  component: PlantSetupScreen,
  parameters: { layout: "fullscreen" },
}
export default meta
type Story = StoryObj<typeof PlantSetupScreen>

export const Claro: Story = {
  name: "Claro",
  globals: { theme: "claro" },
  render: () => <PlantSetupScreen />,
}

export const Escuro: Story = {
  name: "Escuro",
  globals: { theme: "escuro" },
  render: () => <PlantSetupScreen />,
}

export const Mobile: Story = {
  name: "390px",
  globals: { viewport: { value: "mobile390", isRotated: false } },
  render: () => <PlantSetupScreen />,
}

export const MobileEscuro: Story = {
  name: "390px escuro",
  globals: { theme: "escuro", viewport: { value: "mobile390", isRotated: false } },
  render: () => <PlantSetupScreen />,
}
