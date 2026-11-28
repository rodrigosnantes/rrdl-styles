import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { SaveBar } from "@/components/ui/save-bar"
import { toast } from "@/components/ui/sonner"
import { Panel, Row, Spec } from "../doc"

const meta: Meta<typeof SaveBar> = {
  title: "Feedback/Save Bar",
  component: SaveBar,
}
export default meta
type Story = StoryObj<typeof SaveBar>

function SaveBarDemo() {
  const [count, setCount] = React.useState(2)
  return (
    <div className="flex flex-col items-start gap-3">
      <Row>
        <Button variant="secondary" size="sm" onClick={() => setCount((c) => c + 1)}>
          + alteração
        </Button>
        <Spec>count = {count}</Spec>
      </Row>
      <SaveBar
        position="static"
        count={count}
        onDiscard={() => setCount(0)}
        onSave={() => {
          setCount(0)
          toast.success("Alterações salvas", { description: "Dados cadastrais da UHE Pimental." })
        }}
      />
    </div>
  )
}

export const Interativa: Story = {
  render: () => (
    <Panel>
      <SaveBarDemo />
      <Spec>.savebar — só aparece com alterações · "1 alteração não salva" / "N alterações não salvas"</Spec>
    </Panel>
  ),
}

export const Fixa: Story = {
  tags: ["!autodocs"],
  name: "Fixa no rodapé",
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="min-h-[300px] p-6">
      <SaveBar count={1} onSave={() => {}} onDiscard={() => {}} />
    </div>
  ),
}
