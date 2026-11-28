import { Badge } from "rrdl-styles"

export default function Example() {
  return (
    <>
      <Badge variant="success" dot>Ativo</Badge>
      <Badge variant="warning" dot>Pendente</Badge>
      <Badge variant="destructive" dot>Falhou</Badge>
      <Badge dot>Arquivado</Badge>
    </>
  )
}
