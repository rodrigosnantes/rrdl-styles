import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircleHelp, Download, Eye, Pencil, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { IconButton, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Group, Panel, Row, Spec } from "../doc"

const meta: Meta<typeof Tooltip> = {
  title: "Overlay/Tooltip",
  component: Tooltip,
}
export default meta
type Story = StoryObj<typeof Tooltip>

export const Posicoes: Story = {
  name: "Posições",
  render: () => (
    <Panel>
      <Group label="Sempre abertos">
        <Row className="gap-16 py-12 pl-2">
          <Tooltip open>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" aria-label="Baixar CAV">
                <Download size={18} strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top">Baixar CAV</TooltipContent>
          </Tooltip>
          <Tooltip open>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" aria-label="Editar">
                <Pencil size={18} strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Embaixo</TooltipContent>
          </Tooltip>
          <Tooltip open>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" aria-label="Excluir">
                <Trash2 size={18} strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">À direita</TooltipContent>
          </Tooltip>
          <Tooltip open>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon-sm" aria-label="O que é CAV?" className="ml-24">
                <CircleHelp size={16} strokeWidth={1.9} aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left" wide>
              CAV: curvas cota × área × volume do reservatório.
            </TooltipContent>
          </Tooltip>
        </Row>
      </Group>
      <Spec>.tt · .tt.b · .tt.r · .tt.wide (240px)</Spec>
    </Panel>
  ),
}

export const BotaoSoComIcone: Story = {
  name: "IconButton (hover e foco)",
  render: () => (
    <Panel>
      <Row>
        <IconButton label="Tooltip no hover" variant="secondary">
          <Eye size={18} strokeWidth={1.75} aria-hidden="true" />
        </IconButton>
        <IconButton label="Também no foco" variant="secondary" tooltipSide="bottom">
          <Pencil size={18} strokeWidth={1.75} aria-hidden="true" />
        </IconButton>
      </Row>
      <Spec>todo botão só com ícone usa IconButton: aria-label + Tooltip · delay 300ms · offset 8px</Spec>
    </Panel>
  ),
}
