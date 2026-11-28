import { Badge, Button, Card, CardDescription, CardFooter, CardTitle } from "rrdl-styles"

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <div className="flex items-start justify-between gap-3">
        <CardTitle>Atlas</CardTitle>
        <Badge variant="success" dot>Ativo</Badge>
      </div>
      <CardDescription>Plataforma de relatórios para o time de operações.</CardDescription>
      <CardFooter>
        <Button size="sm">Abrir</Button>
        <Button size="sm" variant="ghost">Configurar</Button>
      </CardFooter>
    </Card>
  )
}
