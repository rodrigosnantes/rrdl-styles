import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from "rrdl-styles"

const planos = [
  { nome: "Gratuito", usuarios: "3", armazenamento: "1 GB", preco: "R$ 0" },
  { nome: "Pro", usuarios: "20", armazenamento: "100 GB", preco: "R$ 49" },
  { nome: "Times", usuarios: "Ilimitado", armazenamento: "1 TB", preco: "R$ 199" },
]

export default function Example() {
  return (
    <TableCard className="w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Plano</TableHead>
            <TableHead>Usuários</TableHead>
            <TableHead>Armazenamento</TableHead>
            <TableHead className="text-right">Preço/mês</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {planos.map((p) => (
            <TableRow key={p.nome}>
              <TableCell primary>{p.nome}</TableCell>
              <TableCell>{p.usuarios}</TableCell>
              <TableCell>{p.armazenamento}</TableCell>
              <TableCell className="text-right font-mono">{p.preco}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableCard>
  )
}
