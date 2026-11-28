import { Field, Input } from "rrdl-styles"

export default function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Field label="Nome do projeto" required description="Aparece no menu e nos e-mails.">
        <Input defaultValue="Atlas" />
      </Field>
      <Field label="Slug" required error="Use só letras minúsculas, números e hífen.">
        <Input mono defaultValue="Atlas Web" />
      </Field>
    </div>
  )
}
