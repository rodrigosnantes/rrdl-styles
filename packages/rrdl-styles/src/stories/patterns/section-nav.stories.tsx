import type { Meta, StoryObj } from "@storybook/react-vite"

import { SectionNav, SectionNavContent } from "@/components/patterns/section-nav"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"

const meta: Meta<typeof SectionNav> = {
  title: "Patterns/Section Nav",
  tags: ["!autodocs"],
  component: SectionNav,
}
export default meta
type Story = StoryObj<typeof SectionNav>

export const Padrao: Story = {
  name: "Section Nav",
  render: () => (
    <SectionNav defaultValue="geral">
      <SectionNavContent value="geral">
        <Card>
          <CardTitle>Geral</CardTitle>
          <CardDescription>[Conteúdo da seção] · abaixo de 1024px vira faixa rolável; no mobile, pílulas.</CardDescription>
        </Card>
      </SectionNavContent>
    </SectionNav>
  ),
}
