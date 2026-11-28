import { Checkbox, OptionRow } from "rrdl-styles"

export default function Example() {
  return (
    <div className="flex flex-col gap-4">
      <OptionRow title="Aceito os termos de uso" control={<Checkbox defaultChecked />} />
      <OptionRow title="Quero receber novidades" description="No máximo um e-mail por mês." control={<Checkbox />} />
      <OptionRow title="Opção indisponível" disabled control={<Checkbox disabled />} />
    </div>
  )
}
