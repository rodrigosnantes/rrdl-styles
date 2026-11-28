import * as React from "react"
import {
  Button,
  Combobox,
  Field,
  FieldGrid,
  Input,
  Textarea,
  toast,
  type ComboboxOption,
} from "rrdl-styles"

const times: ComboboxOption[] = [
  { value: "design", label: "Design" },
  { value: "frontend", label: "Front-end" },
  { value: "backend", label: "Back-end" },
  { value: "dados", label: "Dados" },
]

type Errors = Partial<Record<"nome" | "email" | "time", string>>

export default function Example() {
  const [values, setValues] = React.useState({ nome: "", email: "", time: undefined as string | undefined, bio: "" })
  const [errors, setErrors] = React.useState<Errors>({})

  const validate = (): Errors => ({
    nome: values.nome.trim() ? undefined : "Informe o nome.",
    email: /^\S+@\S+\.\S+$/.test(values.email) ? undefined : "Use um e-mail válido, como nome@empresa.com.",
    time: values.time ? undefined : "Escolha um time.",
  })

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.values(next).some(Boolean)) return
    toast.success("Convite enviado", { description: `${values.nome} vai receber um e-mail.` })
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex w-full max-w-[560px] flex-col gap-5">
      <FieldGrid>
        <Field label="Nome" required error={errors.nome}>
          <Input value={values.nome} onChange={(e) => setValues({ ...values, nome: e.target.value })} />
        </Field>
        <Field label="E-mail" required error={errors.email}>
          <Input type="email" placeholder="nome@empresa.com" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} />
        </Field>
      </FieldGrid>
      <Field label="Time" required error={errors.time} description="Define as permissões iniciais.">
        {(p) => <Combobox {...p} options={times} value={values.time} onValueChange={(time) => setValues({ ...values, time })} placeholder="Escolha um time" />}
      </Field>
      <Field label="Mensagem" description="Opcional. Aparece no e-mail de convite.">
        <Textarea maxLength={200} showCount value={values.bio} onChange={(e) => setValues({ ...values, bio: e.target.value })} />
      </Field>
      <div className="flex justify-end gap-2.5">
        <Button variant="secondary" type="reset" onClick={() => { setValues({ nome: "", email: "", time: undefined, bio: "" }); setErrors({}) }}>
          Limpar
        </Button>
        <Button type="submit">Enviar convite</Button>
      </div>
    </form>
  )
}
