import type { Meta, StoryObj } from "@storybook/react-vite"
import { CalendarDays, Waves } from "lucide-react"

import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Panel, Spec } from "../doc"

const meta: Meta<typeof HoverCard> = {
  title: "Overlay/Hover Card",
  component: HoverCard,
}
export default meta
type Story = StoryObj<typeof HoverCard>

function PlantHoverCard({ open }: { open?: boolean }) {
  return (
    <HoverCard open={open}>
      <HoverCardTrigger asChild>
        <a href="#" onClick={(e) => e.preventDefault()} className="font-medium">
          UHE Pimental
        </a>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="flex gap-3">
          <Avatar color="neutral" shape="square">
            <Waves strokeWidth={1.75} />
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold text-foreground">UHE Pimental</div>
            <div className="text-[13px] text-muted-foreground">Rio Xingu · Altamira, PA</div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <Badge variant="brand">UHE</Badge>
              <Badge variant="success" dot>
                CAV em uso
              </Badge>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays size={14} strokeWidth={1.75} aria-hidden="true" />
              Atualizada em 04/04/2025
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}

export const Padrao: Story = {
  name: "Passe o mouse",
  render: () => (
    <Panel>
      <p className="m-0 text-sm text-foreground-2">
        O PAE foi acionado para a <PlantHoverCard /> às 14h20.
      </p>
      <Spec>mesmo visual do Popover · abre em 300ms (também no foco) · fecha em 150ms · só conteúdo complementar</Spec>
    </Panel>
  ),
}

export const Aberto: Story = {
  tags: ["!autodocs"],
  name: "Aberto",
  render: () => (
    <Panel className="min-h-[260px]">
      <p className="m-0 text-sm text-foreground-2">
        O PAE foi acionado para a <PlantHoverCard open /> às 14h20.
      </p>
    </Panel>
  ),
}
