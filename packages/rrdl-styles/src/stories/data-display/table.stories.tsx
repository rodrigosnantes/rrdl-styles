import type { Meta, StoryObj } from "@storybook/react-vite"
import { Download, MoreVertical, Upload } from "lucide-react"

import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/tooltip"

interface Versao {
  id: string
  versao: string
  status: "Em uso" | "Histórico" | "Pendente" | "Erro"
  vigencia: string
  autor: string
}

const data: Versao[] = [
  { id: "1", versao: "CAV vigente", status: "Em uso", vigencia: "Atual", autor: "[usuário]" },
  { id: "2", versao: "CAV anterior", status: "Histórico", vigencia: "Até 04/04/2025", autor: "[usuário]" },
  { id: "3", versao: "[Nova CAV]", status: "Pendente", vigencia: "—", autor: "[usuário]" },
  { id: "4", versao: "[Versão recusada]", status: "Erro", vigencia: "—", autor: "[usuário]" },
]

const statusVariant = { "Em uso": "success", Histórico: "neutral", Pendente: "warning", Erro: "destructive" } as const

const columns: DataTableColumn<Versao>[] = [
  { id: "versao", header: "Versão", primary: true, cell: (r) => r.versao },
  {
    id: "status",
    header: "Status",
    cell: (r) => (
      <Badge variant={statusVariant[r.status]} dot>
        {r.status}
      </Badge>
    ),
  },
  { id: "vigencia", header: "Vigência", cell: (r) => r.vigencia },
  { id: "autor", header: "Enviado por", cell: (r) => r.autor },
]

const meta: Meta<typeof DataTable<Versao>> = {
  title: "Data display/Table",
  component: DataTable,
  parameters: { layout: "padded" },
}
export default meta
type Story = StoryObj<typeof DataTable<Versao>>

const common = {
  data,
  columns,
  getRowId: (r: Versao) => r.id,
  getRowLabel: (r: Versao) => r.versao,
  title: "Versões da CAV",
  countLabel: (n: number) => (n === 1 ? "1 versão" : `${n} versões`),
  selectedLabel: (n: number) => (n === 1 ? "1 selecionada" : `${n} selecionadas`),
  selectable: true,
  searchPlaceholder: "Buscar versão",
  toolbarAction: (
    <Button>
      <Upload size={16} strokeWidth={2} aria-hidden="true" />
      Enviar CAV
    </Button>
  ),
  rowActions: (r: Versao) => (
    <>
      <IconButton label={`Baixar ${r.versao}`} size="icon-sm">
        <Download size={16} strokeWidth={1.8} aria-hidden="true" />
      </IconButton>
      <IconButton label={`Mais ações para ${r.versao}`} size="icon-sm">
        <MoreVertical size={16} aria-hidden="true" />
      </IconButton>
    </>
  ),
}

export const Completa: Story = {
  render: () => <DataTable<Versao> {...common} defaultSelected={["1"]} />,
}

export const Paginada: Story = {
  render: () => (
    <DataTable<Versao>
      {...common}
      pageSize={2}
    />
  ),
}

export const Vazia: Story = {
  render: () => (
    <DataTable<Versao>
      data={[]}
      columns={[
        { id: "tipo", header: "Tipo de comentário", cell: () => null },
        { id: "cor", header: "Cor", cell: () => null },
        { id: "criado", header: "Criado em", cell: () => null },
      ]}
      getRowId={(r) => r.id}
      rowActions={() => null}
      empty={{
        title: "Nenhum tipo cadastrado",
        description: "Estado vazio da tabela.",
        action: (
          <Button variant="secondary" size="sm">
            Cadastrar tipo
          </Button>
        ),
      }}
    />
  ),
}
