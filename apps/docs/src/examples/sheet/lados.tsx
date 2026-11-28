import { Button, Sheet, SheetBody, SheetContent, SheetHeader, SheetTitle, SheetTrigger, type SheetSide } from "rrdl-styles"

const lados: [SheetSide, string][] = [
  ["left", "Esquerda"],
  ["right", "Direita"],
  ["top", "Topo"],
  ["bottom", "Base"],
]

export default function Example() {
  return (
    <>
      {lados.map(([side, label]) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="secondary">{label}</Button>
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Painel — {label.toLowerCase()}</SheetTitle>
            </SheetHeader>
            <SheetBody>
              <p className="m-0 text-sm text-foreground-2">Conteúdo do painel.</p>
            </SheetBody>
          </SheetContent>
        </Sheet>
      ))}
    </>
  )
}
