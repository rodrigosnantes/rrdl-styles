import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "rrdl-styles"

export default function Example() {
  return (
    <Accordion defaultValue={["cobranca"]} className="w-full max-w-lg">
      <AccordionItem value="cobranca">
        <AccordionTrigger subtitle="Quando e como você paga">Cobrança</AccordionTrigger>
        <AccordionContent>A cobrança é mensal, no cartão cadastrado, no dia em que o plano foi contratado.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="cancelamento">
        <AccordionTrigger subtitle="Sem multa e a qualquer momento">Cancelamento</AccordionTrigger>
        <AccordionContent>Cancele em Configurações → Plano. O acesso continua até o fim do período pago.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="dados">
        <AccordionTrigger subtitle="Exportação e exclusão">Seus dados</AccordionTrigger>
        <AccordionContent>Você pode exportar tudo em CSV ou JSON antes de cancelar.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
