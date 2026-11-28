import { Alert, Button } from "rrdl-styles"

export default function Example() {
  return (
    <div className="grid w-full gap-3">
      <Alert variant="info" title="Nova versão disponível">
        A versão 2.5 traz exportação em PDF.
      </Alert>
      <Alert variant="success" title="Domínio verificado" onClose={() => {}}>
        O certificado foi emitido com sucesso.
      </Alert>
      <Alert variant="warning" title="Cartão expira em 5 dias" action={<Button size="sm" variant="secondary">Atualizar pagamento</Button>}>
        Atualize para não interromper o serviço.
      </Alert>
      <Alert variant="destructive" title="Falha no deploy">
        O build parou no passo de testes. Veja os logs para detalhes.
      </Alert>
    </div>
  )
}
