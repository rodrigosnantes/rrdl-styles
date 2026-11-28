import type { Meta, StoryObj } from "@storybook/react-vite"
import { FileText } from "lucide-react"

import { ScrollArea } from "@/components/ui/scroll-area"
import { Grid, Group, Panel, Spec } from "../doc"

const meta: Meta<typeof ScrollArea> = {
  title: "Layout/Scroll Area",
  component: ScrollArea,
}
export default meta

const versions = Array.from({ length: 24 }, (_, i) => `Versão ${24 - i} · ${String((i % 28) + 1).padStart(2, "0")}/0${(i % 9) + 1}/2025`)

export const Rolagem: StoryObj = {
  name: "Scroll Area",
  render: () => (
    <Panel>
      <Grid>
        <Group label="Vertical">
          <ScrollArea className="h-[240px] rounded-xl border border-border bg-card" aria-label="Histórico de versões">
            <div className="flex flex-col p-1.5">
              {versions.map((v) => (
                <div key={v} className="flex h-10 items-center gap-2.5 rounded-sm px-2.5 text-sm text-foreground-2 hover:bg-muted">
                  <FileText size={16} strokeWidth={1.75} className="text-icon" aria-hidden="true" />
                  {v}
                </div>
              ))}
            </div>
          </ScrollArea>
        </Group>
        <Group label="Horizontal">
          <ScrollArea orientation="horizontal" className="w-full rounded-xl border border-border bg-card" aria-label="Unidades geradoras">
            <div className="flex w-max gap-3 p-3">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="flex h-24 w-32 shrink-0 flex-col justify-between rounded-xl border border-border bg-surface-2 p-3">
                  <span className="text-xs font-medium text-muted-foreground">UG {i + 1}</span>
                  <span className="font-mono text-[13px] font-medium">{(38.9 + i * 0.4).toFixed(1).replace(".", ",")} MW</span>
                </div>
              ))}
            </div>
          </ScrollArea>
        </Group>
      </Grid>
      <Spec>barra de 10px · polegar border-strong (hover icon) · viewport focável para rolar com as setas</Spec>
    </Panel>
  ),
}
