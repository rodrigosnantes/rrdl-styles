import { Button, toast } from "rrdl-styles"

function salvar() {
  return new Promise((resolve) => setTimeout(resolve, 1200))
}

export default function Example() {
  const onClick = async () => {
    const id = toast.info("Salvando…", { duration: Infinity })
    try {
      await salvar()
      toast.success("Salvo", { id, duration: 3000 })
    } catch {
      toast.error("Falhou ao salvar", { id })
    }
  }
  return <Button onClick={onClick}>Salvar com feedback</Button>
}
