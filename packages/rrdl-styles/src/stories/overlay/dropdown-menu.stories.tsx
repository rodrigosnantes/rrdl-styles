import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Copy, Download, Eye, MoreVertical, Pencil, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Group, Panel, Row, Spec } from "../doc"

const meta: Meta<typeof DropdownMenu> = {
  title: "Overlay/Dropdown Menu",
  component: DropdownMenu,
}
export default meta
type Story = StoryObj<typeof DropdownMenu>

function ActionsMenu({ open }: { open?: boolean }) {
  return (
    <DropdownMenu defaultOpen={open} modal={!open}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" aria-label="Ações da CAV anterior">
              <MoreVertical size={18} aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent>Ações da CAV anterior</TooltipContent>
      </Tooltip>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <Eye strokeWidth={1.8} aria-hidden="true" />
          Ver gráfico
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Download strokeWidth={1.8} aria-hidden="true" />
          Baixar
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Pencil strokeWidth={1.8} aria-hidden="true" />
          Editar
          <DropdownMenuShortcut>E</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <Trash2 strokeWidth={1.8} aria-hidden="true" />
          Excluir
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function AdvancedMenu() {
  const [chart, setChart] = React.useState(true)
  const [unit, setUnit] = React.useState("hm3")
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary">Opções da CAV</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[240px]">
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Copy strokeWidth={1.8} aria-hidden="true" />
            Copiar para
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>UHE Pimental</DropdownMenuItem>
            <DropdownMenuItem>[Usina 2]</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={chart} onCheckedChange={setChart}>
          Mostrar no gráfico
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Unidade de volume</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={unit} onValueChange={setUnit}>
          <DropdownMenuRadioItem value="hm3">hm³</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="m3">m³</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export const Acoes: Story = {
  name: "Menu de ações",
  render: () => (
    <Panel>
      <Row className="gap-6">
        <Group label="Botão só com ícone">
          <ActionsMenu />
        </Group>
        <Group label="Submenu, checkbox e radio">
          <AdvancedMenu />
        </Group>
      </Row>
      <Spec>.menu.w · .opt · .opt.danger · .sep · atalho em Kbd</Spec>
    </Panel>
  ),
}

export const Aberto: Story = {
  tags: ["!autodocs"],
  name: "Aberto",
  render: () => (
    <div className="min-h-[260px]">
      <ActionsMenu open />
    </div>
  ),
}
