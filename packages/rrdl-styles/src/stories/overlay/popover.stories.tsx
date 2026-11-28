import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Info } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FilterPopover, Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Group, Panel, Row, Spec } from "../doc"

const meta: Meta<typeof Popover> = {
  title: "Overlay/Popover",
  component: Popover,
}
export default meta
type Story = StoryObj<typeof Popover>

function FiltersDemo({ open }: { open?: boolean }) {
  const [v, setV] = React.useState(["uso", "pend"])
  return (
    <FilterPopover
      title="Status da CAV"
      defaultOpen={open}
      options={[
        { value: "uso", label: "Em uso" },
        { value: "pend", label: "Pendente" },
        { value: "hist", label: "Histórico" },
      ]}
      value={v}
      onValueChange={setV}
    />
  )
}

export const Basico: Story = {
  name: "Popover",
  render: () => (
    <Panel>
      <Row>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="secondary">
              <Info size={16} strokeWidth={1.9} aria-hidden="true" />
              Sobre a CAV
            </Button>
          </PopoverTrigger>
          <PopoverContent>
            <div className="text-sm font-semibold">Curvas cota × área × volume</div>
            <p className="mt-1 mb-0 text-[13px] text-foreground-2">
              Relacionam o nível do reservatório com a área alagada e o volume armazenado.
            </p>
          </PopoverContent>
        </Popover>
      </Row>
      <Spec>.pop — 300px, p-4, raio 14, sombra lg, offset 8px</Spec>
    </Panel>
  ),
}

export const Filtros: Story = {
  name: "Filtros (FilterPopover)",
  render: () => (
    <Panel>
      <Group label="Clique no botão">
        <FiltersDemo />
      </Group>
      <Spec>título + fechar · lista de Checkbox · "Limpar" e "Aplicar" · contagem em Badge brand de 20px</Spec>
    </Panel>
  ),
}

export const FiltrosAberto: Story = {
  tags: ["!autodocs"],
  name: "Filtros aberto",
  render: () => (
    <div className="min-h-[340px]">
      <FiltersDemo open />
    </div>
  ),
}
