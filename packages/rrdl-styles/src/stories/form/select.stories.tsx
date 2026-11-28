import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Field } from "@/components/ui/field"
import { NativeSelect } from "@/components/ui/native-select"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Panel, Spec } from "../doc"

const meta: Meta = { title: "Form/Select" }
export default meta

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4"

function UsinaSelect({ open }: { open?: boolean }) {
  const [v, setV] = React.useState("pimental")
  return (
    <Field label="Usina" className="max-w-[360px]">
      {(p) => (
        <Select value={v} onValueChange={setV} defaultOpen={open}>
          <SelectTrigger {...p}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pimental">UHE Pimental</SelectItem>
            <SelectItem value="u2">[Usina 2]</SelectItem>
            <SelectItem value="u3">[Usina 3]</SelectItem>
          </SelectContent>
        </Select>
      )}
    </Field>
  )
}

export const Personalizado: StoryObj = {
  name: "Select (Radix)",
  render: () => (
    <Panel>
      <div className={grid}>
        <UsinaSelect />
        <Field label="Fuso horário" error="Escolha um fuso horário.">
          {(p) => (
            <Select>
              <SelectTrigger {...p}>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sp">America/Sao_Paulo</SelectItem>
              </SelectContent>
            </Select>
          )}
        </Field>
        <Field label="Tipo" description="Desabilitado">
          {(p) => (
            <Select disabled defaultValue="UHE">
              <SelectTrigger {...p}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="UHE">UHE</SelectItem>
              </SelectContent>
            </Select>
          )}
        </Field>
      </div>
      <Spec>.trigger · .menu · .opt · .opt.on — use quando a opção precisa de mais contexto</Spec>
    </Panel>
  ),
}

export const Aberto: StoryObj = {
  tags: ["!autodocs"],
  name: "Select aberto",
  parameters: { a11y: { test: "todo" } },
  render: () => (
    <div className="min-h-[260px]">
      <UsinaSelect open />
    </div>
  ),
}

export const Nativo: StoryObj = {
  name: "NativeSelect",
  render: () => (
    <Panel>
      <div className={grid}>
        <Field label="Estado" description="Padrão">
          <NativeSelect defaultValue="PA">
            <option value="PA">PA</option>
            <option value="AM">AM</option>
            <option value="MT">MT</option>
            <option value="TO">TO</option>
          </NativeSelect>
        </Field>
        <Field label="Fuso horário" error="Escolha um fuso horário.">
          <NativeSelect>
            <option>Selecione</option>
          </NativeSelect>
        </Field>
        <Field label="Tipo" description="Desabilitado">
          <NativeSelect disabled>
            <option>UHE</option>
          </NativeSelect>
        </Field>
      </div>
      <Spec>select.inp + .chev — para listas curtas; usa o seletor do sistema no mobile</Spec>
    </Panel>
  ),
}
