import type { Meta, StoryObj } from "@storybook/react-vite"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const meta: Meta<typeof Accordion> = {
  title: "Layout/Accordion",
  component: Accordion,
}
export default meta

export const Accordions: StoryObj = {
  name: "Accordion",
  render: () => (
    <Accordion defaultValue={["identificacao"]}>
      <AccordionItem value="identificacao">
        <AccordionTrigger subtitle="Nome, apelido e tipo">Identificação</AccordionTrigger>
        <AccordionContent>Como a usina aparece em telas, relatórios e notificações.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="localizacao">
        <AccordionTrigger subtitle="Cidade, rio, estado, coordenadas e fuso">Localização</AccordionTrigger>
        <AccordionContent>Usada nos dados hidrológicos e no horário dos registros.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="cav">
        <AccordionTrigger subtitle="Curvas cota × área × volume">CAV</AccordionTrigger>
        <AccordionContent>Envie uma nova versão ou baixe o modelo para preencher.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}
