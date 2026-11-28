import { OptionRow, Switch } from "rrdl-styles"

export default function Example() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <OptionRow controlPosition="end" title="Modo foco" description="Silencia notificações" control={<Switch defaultChecked />} />
      <OptionRow controlPosition="end" title="Backup automático" description="Toda noite às 2h" control={<Switch />} />
      <OptionRow controlPosition="end" title="Sincronizar" description="Indisponível no plano gratuito" disabled control={<Switch disabled />} />
    </div>
  )
}
