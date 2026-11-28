import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Grid, Group, Panel, Spec } from "../doc"

const meta: Meta<typeof Progress> = {
  title: "Feedback/Progress",
  component: Progress,
  args: { value: 62, label: "Enviando nova CAV", showValue: true, variant: "primary", size: "md" },
  argTypes: {
    variant: { control: "select", options: ["primary", "success", "warning", "destructive"] },
    size: { control: "select", options: ["sm", "md"] },
    value: { control: { type: "range", min: 0, max: 100 } },
  },
}
export default meta

export const Playground: StoryObj<typeof Progress> = {
  render: (args) => <div className="max-w-md"><Progress {...args} /></div>,
}

function UploadDemo() {
  const [v, setV] = React.useState(0)
  React.useEffect(() => {
    if (v >= 100) return
    const t = setTimeout(() => setV((x) => Math.min(100, x + 7)), 250)
    return () => clearTimeout(t)
  }, [v])
  return (
    <div className="flex flex-col gap-3">
      <Progress
        label="Enviando nova CAV"
        showValue
        value={v}
        variant={v >= 100 ? "success" : "primary"}
        description={v >= 100 ? "Envio concluído." : `${Math.round((v / 100) * 40)} de 40 linhas`}
      />
      <Button variant="secondary" size="sm" className="self-start" onClick={() => setV(0)}>
        Reiniciar
      </Button>
    </div>
  )
}

export const Progresso: StoryObj = {
  name: "Variantes",
  render: () => (
    <Panel>
      <Grid>
        <Group label="Com rótulo e valor (animado)">
          <UploadDemo />
        </Group>
        <Group label="Indeterminado">
          <Progress label="Processando curvas" description="Pode levar alguns segundos." />
        </Group>
      </Grid>
      <Group label="Variantes e tamanhos">
        <div className="flex max-w-[480px] flex-col gap-4">
          <Progress aria-label="Primário 62%" value={62} />
          <Progress aria-label="Sucesso 100%" value={100} variant="success" />
          <Progress aria-label="Atenção 85%" value={85} variant="warning" />
          <Progress aria-label="Erro 30%" value={30} variant="destructive" />
          <Progress aria-label="Pequeno 45%" value={45} size="sm" />
        </div>
      </Group>
      <Spec>trilho muted 8px (sm 6px) · barra primary ou *-dot · role=&quot;progressbar&quot; com aria-valuenow</Spec>
    </Panel>
  ),
}
