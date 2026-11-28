import type { Meta, StoryObj } from "@storybook/react-vite"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Grid, Group, Panel, Spec } from "../doc"

const meta: Meta<typeof Tabs> = {
  title: "Navigation/Tabs",
  component: Tabs,
}
export default meta

const tabPanel = "mt-4 rounded-xl border border-border bg-surface-2 p-5 text-foreground-2"

export const TabsVariantes: StoryObj = {
  name: "Variantes",
  render: () => (
    <Panel>
      <Group label="Sublinhado">
        <Tabs defaultValue="geral">
          <TabsList aria-label="Seções do setup">
            <TabsTrigger value="geral">Geral</TabsTrigger>
            <TabsTrigger value="ftp">FTP</TabsTrigger>
            <TabsTrigger value="hidro">Dados hidrológicos</TabsTrigger>
            <TabsTrigger value="ug">Unidade geradora</TabsTrigger>
            <TabsTrigger value="vert">Vertedor</TabsTrigger>
          </TabsList>
          {["geral", "ftp", "hidro", "ug", "vert"].map((v) => (
            <TabsContent key={v} value={v} className={tabPanel}>
              Conteúdo da aba <strong className="text-foreground">{v}</strong>.
            </TabsContent>
          ))}
        </Tabs>
      </Group>
      <Grid>
        <Group label="Pílulas">
          <Tabs variant="pills" defaultValue="semana">
            <TabsList aria-label="Período">
              <TabsTrigger value="dia">Dia</TabsTrigger>
              <TabsTrigger value="semana">Semana</TabsTrigger>
              <TabsTrigger value="mes">Mês</TabsTrigger>
              <TabsTrigger value="ano">Ano</TabsTrigger>
            </TabsList>
            {["dia", "semana", "mes", "ano"].map((v) => (
              <TabsContent key={v} value={v} className="mt-3 text-[13px] text-muted-foreground">
                Visão por {v}.
              </TabsContent>
            ))}
          </Tabs>
        </Group>
        <Group label="Vertical">
          <Tabs variant="vertical" defaultValue="geral">
            <TabsList aria-label="Configurações">
              <TabsTrigger value="geral">Geral</TabsTrigger>
              <TabsTrigger value="ftp">FTP</TabsTrigger>
              <TabsTrigger value="hidro">Dados hidrológicos</TabsTrigger>
              <TabsTrigger value="sim">Simulador</TabsTrigger>
            </TabsList>
            {["geral", "ftp", "hidro", "sim"].map((v) => (
              <TabsContent key={v} value={v} className="text-[13px] text-muted-foreground">
                Configurações: {v}.
              </TabsContent>
            ))}
          </Tabs>
        </Group>
      </Grid>
      <Spec>.tabs-u / .tab-u · .tabs-p / .tab-p · .tabs-v / .tab-v · role=&quot;tablist&quot;</Spec>
    </Panel>
  ),
}
