import * as React from "react"
import { Button } from "rrdl-styles"

export default function Example() {
  const [saving, setSaving] = React.useState(false)
  return (
    <>
      <Button
        loading={saving}
        onClick={() => {
          setSaving(true)
          setTimeout(() => setSaving(false), 1500)
        }}
      >
        {saving ? "Salvando…" : "Salvar"}
      </Button>
      <Button disabled>Desabilitado</Button>
    </>
  )
}
