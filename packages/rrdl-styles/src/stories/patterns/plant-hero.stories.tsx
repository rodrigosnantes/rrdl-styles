import type { Meta, StoryObj } from "@storybook/react-vite"

import { PlantHero } from "@/components/patterns/plant-hero"

const meta: Meta<typeof PlantHero> = {
  title: "Patterns/Plant Hero",
  tags: ["!autodocs"],
  component: PlantHero,
}
export default meta
type Story = StoryObj<typeof PlantHero>

export const Padrao: Story = {
  name: "Plant Hero",
  render: () => (
    <PlantHero
      name="UHE Pimental"
      type="UHE"
      tags={["Rio Xingu", "Altamira, PA"]}
      timezone="America/Sao_Paulo"
      stats={[
        { label: "Coordenadas", value: "-3,437917, -51,947476", mono: true },
        { label: "CAV", value: "Vigente em uso", status: "success" },
        { label: "Logotipo", value: "Não enviado", status: "warning" },
        { label: "Tipos de comentários", value: "Nenhum cadastrado", status: "neutral" },
      ]}
    />
  ),
}
