import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Combobox, MultiCombobox, type ComboboxOption } from "@/components/ui/combobox"
import { Field } from "@/components/ui/field"
import { Panel, Spec } from "../doc"

const meta: Meta<typeof Combobox> = {
  title: "Form/Combobox",
  component: Combobox,
}
export default meta
type Story = StoryObj<typeof Combobox>

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4"

const usinas: ComboboxOption[] = [
  { value: "pimental", label: "UHE Pimental", description: "Rio Xingu · Altamira, PA", keywords: ["xingu"] },
  { value: "u2", label: "[Usina 2]", description: "[Rio] · [Cidade, UF]" },
  { value: "u3", label: "[Usina 3]", description: "[Rio] · [Cidade, UF]" },
  { value: "u4", label: "[Usina 4]", description: "Sem acesso", disabled: true },
]

/** Fusos IANA usados no Brasil, agrupados por região. */
const fusos: ComboboxOption[] = [
  { value: "America/Sao_Paulo", label: "America/Sao_Paulo", description: "UTC−3 · Sudeste, Sul, GO, DF", group: "UTC−3", keywords: ["brasilia", "brt"] },
  { value: "America/Belem", label: "America/Belem", description: "UTC−3 · PA (leste), AP", group: "UTC−3", keywords: ["para"] },
  { value: "America/Santarem", label: "America/Santarem", description: "UTC−3 · PA (oeste)", group: "UTC−3", keywords: ["para"] },
  { value: "America/Araguaina", label: "America/Araguaina", description: "UTC−3 · TO", group: "UTC−3", keywords: ["tocantins"] },
  { value: "America/Fortaleza", label: "America/Fortaleza", description: "UTC−3 · CE, MA, PI, RN, PB", group: "UTC−3" },
  { value: "America/Recife", label: "America/Recife", description: "UTC−3 · PE", group: "UTC−3" },
  { value: "America/Bahia", label: "America/Bahia", description: "UTC−3 · BA", group: "UTC−3" },
  { value: "America/Maceio", label: "America/Maceio", description: "UTC−3 · AL, SE", group: "UTC−3" },
  { value: "America/Manaus", label: "America/Manaus", description: "UTC−4 · AM (leste), RR", group: "UTC−4", keywords: ["amazonas"] },
  { value: "America/Cuiaba", label: "America/Cuiaba", description: "UTC−4 · MT", group: "UTC−4", keywords: ["mato grosso"] },
  { value: "America/Campo_Grande", label: "America/Campo_Grande", description: "UTC−4 · MS", group: "UTC−4" },
  { value: "America/Porto_Velho", label: "America/Porto_Velho", description: "UTC−4 · RO", group: "UTC−4", keywords: ["rondonia"] },
  { value: "America/Boa_Vista", label: "America/Boa_Vista", description: "UTC−4 · RR", group: "UTC−4" },
  { value: "America/Rio_Branco", label: "America/Rio_Branco", description: "UTC−5 · AC, AM (oeste)", group: "UTC−5", keywords: ["acre"] },
  { value: "America/Noronha", label: "America/Noronha", description: "UTC−2 · Fernando de Noronha", group: "UTC−2" },
]

const estados: ComboboxOption[] = ["AC", "AM", "AP", "BA", "GO", "MA", "MG", "MT", "MS", "PA", "PR", "RO", "RR", "SC", "SP", "TO"].map(
  (uf) => ({ value: uf, label: uf })
)

function SingleDemo() {
  const [v, setV] = React.useState<string | undefined>("pimental")
  return (
    <Field label="Usina" description="Busque pelo nome ou pelo rio.">
      {(p) => <Combobox {...p} options={usinas} value={v} onValueChange={setV} placeholder="Escolha uma usina" searchPlaceholder="Buscar usina…" clearable />}
    </Field>
  )
}

export const Unica: Story = {
  name: "Escolha única",
  render: () => (
    <Panel>
      <div className={grid}>
        <SingleDemo />
      </div>
      <Spec>gatilho igual ao Select · lista com busca (Popover + Command) · descrição e item desabilitado · X para limpar</Spec>
    </Panel>
  ),
}

function TimezoneDemo() {
  const [v, setV] = React.useState<string | undefined>("America/Sao_Paulo")
  return (
    <Field label="Fuso horário" description="Digite a cidade, o estado ou o UTC.">
      {(p) => <Combobox {...p} options={fusos} value={v} onValueChange={setV} searchPlaceholder="Buscar fuso…" className="[&_button[role=combobox]]:font-mono [&_button[role=combobox]]:text-sm" />}
    </Field>
  )
}

export const ComGrupos: Story = {
  name: "Lista longa com grupos",
  render: () => (
    <Panel>
      <div className={grid}>
        <TimezoneDemo />
      </div>
      <Spec>grupos em Overline · palavras-chave extras na busca (ex.: &quot;acre&quot;, &quot;UTC−4&quot;)</Spec>
    </Panel>
  ),
}

function MultiDemo() {
  const [v, setV] = React.useState<string[]>(["PA", "AM"])
  return (
    <Field label="Estados atendidos" description="A lista continua aberta entre as escolhas.">
      {(p) => <MultiCombobox {...p} options={estados} value={v} onValueChange={setV} searchPlaceholder="Buscar estado…" />}
    </Field>
  )
}

export const Multipla: Story = {
  name: "Múltipla escolha",
  render: () => (
    <Panel>
      <div className={grid}>
        <MultiDemo />
      </div>
      <Spec>chips brand removíveis dentro do campo · resume em &quot;+N&quot; depois de 3</Spec>
    </Panel>
  ),
}

function AsyncDemo() {
  const [loading, setLoading] = React.useState(false)
  const [results, setResults] = React.useState<ComboboxOption[]>([])
  const [v, setV] = React.useState<string | undefined>()
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  return (
    <Field label="Cidade principal" description="Simula busca no servidor (600ms).">
      {(p) => (
        <Combobox
          {...p}
          options={results}
          value={v}
          onValueChange={setV}
          loading={loading}
          shouldFilter={false}
          placeholder="Digite para buscar"
          searchPlaceholder="Ex.: Altamira"
          emptyText="Digite ao menos 2 letras."
          onSearchChange={(q) => {
            clearTimeout(timer.current)
            if (q.trim().length < 2) {
              setResults([])
              setLoading(false)
              return
            }
            setLoading(true)
            timer.current = setTimeout(() => {
              const all = ["Altamira", "Anapu", "Belém", "Brasil Novo", "Marabá", "Senador José Porfírio", "Vitória do Xingu"]
              setResults(all.filter((c) => c.toLowerCase().includes(q.toLowerCase())).map((c) => ({ value: c, label: c, description: "PA" })))
              setLoading(false)
            }, 600)
          }}
        />
      )}
    </Field>
  )
}

export const Assincrono: Story = {
  name: "Busca no servidor",
  render: () => (
    <Panel>
      <div className={grid}>
        <AsyncDemo />
      </div>
      <Spec>onSearchChange + shouldFilter=false + loading (Spinner)</Spec>
    </Panel>
  ),
}

export const Estados: Story = {
  render: () => (
    <Panel>
      <div className={grid}>
        <Field label="Usina" description="Vazio">
          {(p) => <Combobox {...p} options={usinas} placeholder="Escolha uma usina" />}
        </Field>
        <Field label="Usina" required error="Escolha uma usina.">
          {(p) => <Combobox {...p} options={usinas} placeholder="Escolha uma usina" />}
        </Field>
        <Field label="Usina" description="Desabilitado">
          {(p) => <Combobox {...p} options={usinas} defaultValue="pimental" disabled />}
        </Field>
        <Field label="Estados" error="Escolha ao menos um estado.">
          {(p) => <MultiCombobox {...p} options={estados} />}
        </Field>
        <Field label="Estados" description="Desabilitado">
          {(p) => <MultiCombobox {...p} options={estados} defaultValue={["PA"]} disabled />}
        </Field>
      </div>
    </Panel>
  ),
}
