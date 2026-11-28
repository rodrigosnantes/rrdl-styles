import * as React from "react"
import { Checkbox, OptionRow } from "rrdl-styles"

const canais = [
  ["email", "E-mail"],
  ["push", "Notificação push"],
  ["sms", "SMS"],
] as const

export default function Example() {
  const [ativos, setAtivos] = React.useState<Record<string, boolean>>({ email: true, push: false, sms: true })
  const total = canais.filter(([k]) => ativos[k]).length
  const todos = total === 0 ? false : total === canais.length ? true : "indeterminate"

  return (
    <div className="flex flex-col gap-3.5">
      <OptionRow
        title="Notificações"
        description="Canais que recebem alertas"
        control={<Checkbox checked={todos} onCheckedChange={() => setAtivos(Object.fromEntries(canais.map(([k]) => [k, todos !== true])))} />}
      />
      {canais.map(([k, label]) => (
        <OptionRow
          key={k}
          indent
          title={label}
          control={<Checkbox checked={ativos[k]} onCheckedChange={(c) => setAtivos({ ...ativos, [k]: c === true })} />}
        />
      ))}
    </div>
  )
}
