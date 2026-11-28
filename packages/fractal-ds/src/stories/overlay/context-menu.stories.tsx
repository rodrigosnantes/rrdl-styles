import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Copy, Download, Eye, FileText, Pencil, Trash2 } from "lucide-react"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { ListItem } from "@/components/ui/card"
import { Group, Panel, Spec } from "../doc"

const meta: Meta<typeof ContextMenu> = {
  title: "Overlay/Context Menu",
  component: ContextMenu,
}
export default meta

function CavContextMenu() {
  const [chart, setChart] = React.useState(true)
  const [unit, setUnit] = React.useState("hm3")
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        {/* Focável para abrir com Shift+F10 ou a tecla Menu. */}
        <div
          tabIndex={0}
          aria-label="CAV anterior, vigente até 04/04/2025. Abra o menu de ações com Shift+F10."
          className="rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
        >
          <ListItem
            icon={<FileText strokeWidth={1.75} />}
            title="CAV anterior"
            description="Vigente até 04/04/2025 · clique com o botão direito"
          />
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-[240px]">
        <ContextMenuLabel>CAV anterior</ContextMenuLabel>
        <ContextMenuItem>
          <Eye strokeWidth={1.8} aria-hidden="true" />
          Ver gráfico
        </ContextMenuItem>
        <ContextMenuItem>
          <Download strokeWidth={1.8} aria-hidden="true" />
          Baixar
          <ContextMenuShortcut>⌘D</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Pencil strokeWidth={1.8} aria-hidden="true" />
          Editar
          <ContextMenuShortcut>E</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Copy strokeWidth={1.8} aria-hidden="true" />
            Copiar para
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>UHE Pimental</ContextMenuItem>
            <ContextMenuItem>[Usina 2]</ContextMenuItem>
            <ContextMenuItem>[Usina 3]</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={chart} onCheckedChange={setChart}>
          Mostrar no gráfico
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel>Unidade de volume</ContextMenuLabel>
        <ContextMenuRadioGroup value={unit} onValueChange={setUnit}>
          <ContextMenuRadioItem value="hm3">hm³</ContextMenuRadioItem>
          <ContextMenuRadioItem value="m3">m³</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <Trash2 strokeWidth={1.8} aria-hidden="true" />
          Excluir
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export const MenuDeContexto: StoryObj = {
  name: "Context Menu",
  render: () => (
    <Panel>
      <Group label="Clique com o botão direito (ou Shift+F10 com o item focado)">
        <div className="max-w-[420px]">
          <CavContextMenu />
        </div>
      </Group>
      <Spec>mesmo visual de .menu.w / .opt · submenu · checkbox · radio · destrutivo · atalho em Kbd</Spec>
    </Panel>
  ),
}
