import { Tabs, TabsContent, TabsList, TabsTrigger } from "rrdl-styles"

export default function Example() {
  return (
    <Tabs defaultValue="geral" className="w-full">
      <TabsList aria-label="Configurações do projeto">
        <TabsTrigger value="geral">Geral</TabsTrigger>
        <TabsTrigger value="membros">Membros</TabsTrigger>
        <TabsTrigger value="integracoes">Integrações</TabsTrigger>
        <TabsTrigger value="cobranca">Cobrança</TabsTrigger>
      </TabsList>
      {["geral", "membros", "integracoes", "cobranca"].map((v) => (
        <TabsContent key={v} value={v} className="pt-4 text-sm text-foreground-2">
          Conteúdo da aba <strong className="text-foreground">{v}</strong>.
        </TabsContent>
      ))}
    </Tabs>
  )
}
