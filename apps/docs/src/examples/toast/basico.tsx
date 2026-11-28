import { Button, toast } from "rrdl-styles"

export default function Example() {
  return (
    <>
      <Button variant="secondary" onClick={() => toast.success("Alterações salvas", { description: "O projeto Atlas foi atualizado." })}>
        Sucesso
      </Button>
      <Button variant="secondary" onClick={() => toast.info("Exportação iniciada", { description: "Avisaremos quando terminar." })}>
        Informação
      </Button>
      <Button variant="secondary" onClick={() => toast.warning("Limite próximo", { description: "Você usou 90% do armazenamento." })}>
        Atenção
      </Button>
      <Button variant="secondary" onClick={() => toast.error("Não foi possível salvar", { description: "Verifique sua conexão." })}>
        Erro
      </Button>
    </>
  )
}
