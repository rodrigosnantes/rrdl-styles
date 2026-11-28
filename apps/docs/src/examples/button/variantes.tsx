import { Button } from "rrdl-styles"

export default function Example() {
  return (
    <>
      <Button>Salvar</Button>
      <Button variant="secondary">Cancelar</Button>
      <Button variant="ghost">Descartar</Button>
      <Button variant="inverse">Publicar</Button>
      <Button variant="destructive">Excluir</Button>
      <Button variant="destructive-soft">Remover</Button>
    </>
  )
}
