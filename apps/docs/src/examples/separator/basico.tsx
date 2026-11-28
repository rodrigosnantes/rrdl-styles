import { Separator } from "rrdl-styles"

export default function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 text-sm text-foreground-2">
      <div>
        <div className="font-semibold text-foreground">rrdl-styles</div>
        <div className="text-muted-foreground">Design system em React</div>
      </div>
      <Separator />
      <div className="flex h-5 items-center gap-3">
        <span>Guia</span>
        <Separator orientation="vertical" />
        <span>Componentes</span>
        <Separator orientation="vertical" />
        <span>GitHub</span>
      </div>
      <Separator label="ou" />
    </div>
  )
}
