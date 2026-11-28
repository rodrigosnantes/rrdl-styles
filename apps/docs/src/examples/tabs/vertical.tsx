import { Tabs, TabsContent, TabsList, TabsTrigger } from "rrdl-styles"

const secoes = [
  ["perfil", "Perfil"],
  ["seguranca", "Segurança"],
  ["notificacoes", "Notificações"],
  ["api", "Chaves de API"],
]

export default function Example() {
  return (
    <Tabs variant="vertical" defaultValue="perfil" className="w-full">
      <TabsList aria-label="Configurações da conta">
        {secoes.map(([v, l]) => (
          <TabsTrigger key={v} value={v}>
            {l}
          </TabsTrigger>
        ))}
      </TabsList>
      {secoes.map(([v, l]) => (
        <TabsContent key={v} value={v} className="rounded-xl border border-border bg-card p-5 text-sm text-foreground-2">
          Configurações de <strong className="text-foreground">{l}</strong>.
        </TabsContent>
      ))}
    </Tabs>
  )
}
