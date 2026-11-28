import * as React from "react"
import { Field, Input, SaveBar, toast } from "rrdl-styles"

const inicial = { nome: "Atlas", dominio: "atlas.app" }

export default function Example() {
  const [salvo, setSalvo] = React.useState(inicial)
  const [form, setForm] = React.useState(inicial)
  const alteracoes = (Object.keys(form) as (keyof typeof form)[]).filter((k) => form[k] !== salvo[k]).length

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field label="Nome do projeto">
        <Input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
      </Field>
      <Field label="Domínio">
        <Input value={form.dominio} onChange={(e) => setForm({ ...form, dominio: e.target.value })} />
      </Field>
      <SaveBar
        position="static"
        count={alteracoes}
        onDiscard={() => setForm(salvo)}
        onSave={() => {
          setSalvo(form)
          toast.success("Alterações salvas")
        }}
      />
    </div>
  )
}
