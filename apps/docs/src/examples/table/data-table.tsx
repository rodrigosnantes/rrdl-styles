import { Download, MoreVertical, Plus } from "lucide-react"
import { Badge, Button, DataTable, IconButton, type DataTableColumn } from "rrdl-styles"

interface Deploy {
  id: string
  versao: string
  status: "Publicado" | "Em andamento" | "Falhou"
  ambiente: string
  autor: string
}

const deploys: Deploy[] = [
  { id: "1", versao: "v2.4.1", status: "Publicado", ambiente: "Produção", autor: "Marina Costa" },
  { id: "2", versao: "v2.4.0", status: "Publicado", ambiente: "Produção", autor: "Pedro Lima" },
  { id: "3", versao: "v2.5.0-rc.1", status: "Em andamento", ambiente: "Homologação", autor: "Ana Reis" },
  { id: "4", versao: "v2.3.9", status: "Falhou", ambiente: "Homologação", autor: "Pedro Lima" },
]

const statusVariant = { Publicado: "success", "Em andamento": "warning", Falhou: "destructive" } as const

const columns: DataTableColumn<Deploy>[] = [
  { id: "versao", header: "Versão", primary: true, cell: (d) => d.versao },
  { id: "status", header: "Status", cell: (d) => <Badge variant={statusVariant[d.status]} dot>{d.status}</Badge> },
  { id: "ambiente", header: "Ambiente", cell: (d) => d.ambiente },
  { id: "autor", header: "Autor", cell: (d) => d.autor },
]

export default function Example() {
  return (
    <DataTable
      className="w-full"
      title="Deploys"
      data={deploys}
      columns={columns}
      getRowId={(d) => d.id}
      getRowLabel={(d) => d.versao}
      countLabel={(n) => `${n} deploys`}
      selectedLabel={(n) => (n === 1 ? "1 selecionado" : `${n} selecionados`)}
      selectable
      searchPlaceholder="Buscar versão"
      toolbarAction={
        <Button>
          <Plus size={16} strokeWidth={2} aria-hidden="true" />
          Novo deploy
        </Button>
      }
      rowActions={(d) => (
        <>
          <IconButton label={`Baixar logs de ${d.versao}`} size="icon-sm">
            <Download size={16} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>
          <IconButton label={`Mais ações para ${d.versao}`} size="icon-sm">
            <MoreVertical size={16} aria-hidden="true" />
          </IconButton>
        </>
      )}
    />
  )
}
