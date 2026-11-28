import { Tabs, TabsContent, TabsList, TabsTrigger } from "rrdl-styles"

export default function Example() {
  return (
    <Tabs variant="pills" defaultValue="semana">
      <TabsList aria-label="Período">
        <TabsTrigger value="dia">Dia</TabsTrigger>
        <TabsTrigger value="semana">Semana</TabsTrigger>
        <TabsTrigger value="mes">Mês</TabsTrigger>
        <TabsTrigger value="ano">Ano</TabsTrigger>
      </TabsList>
      {["dia", "semana", "mes", "ano"].map((v) => (
        <TabsContent key={v} value={v} className="pt-3 text-sm text-muted-foreground">
          Gráfico por {v}.
        </TabsContent>
      ))}
    </Tabs>
  )
}
