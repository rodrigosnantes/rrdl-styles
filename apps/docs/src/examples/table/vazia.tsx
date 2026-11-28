import { Button, DataTable } from "rrdl-styles"

export default function Example() {
  return (
    <DataTable
      className="w-full"
      data={[] as { id: string; nome: string }[]}
      columns={[
        { id: "nome", header: "Nome", cell: (r) => r.nome },
        { id: "criado", header: "Criado em", cell: () => null },
      ]}
      getRowId={(r) => r.id}
      empty={{
        title: "Nenhuma chave de API",
        description: "Crie uma chave para acessar a API.",
        action: <Button variant="secondary" size="sm">Criar chave</Button>,
      }}
    />
  )
}
