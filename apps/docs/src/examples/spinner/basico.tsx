import { Button, Spinner } from "rrdl-styles"

export default function Example() {
  return (
    <>
      <Spinner size="sm" label="Carregando" />
      <Spinner size="md" label="Carregando" className="text-primary" />
      <Spinner size="lg" label="Carregando" className="text-icon" />
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner className="text-icon" />
        Sincronizando…
      </span>
      <Button loading>Salvando…</Button>
    </>
  )
}
