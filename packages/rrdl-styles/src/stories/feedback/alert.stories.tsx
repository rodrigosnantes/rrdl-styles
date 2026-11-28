import type { Meta, StoryObj } from "@storybook/react-vite"

import { Alert, Banner } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Panel, Spec } from "../doc"

const meta: Meta<typeof Alert> = {
  title: "Feedback/Alert",
  component: Alert,
  args: { variant: "info", title: "Nova CAV em análise", children: "A versão enviada passa a valer depois da aprovação." },
  argTypes: { variant: { control: "select", options: ["info", "success", "warning", "destructive"] } },
}
export default meta
type Story = StoryObj<typeof Alert>

export const Playground: Story = {}

const grid2 = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-4"

export const Variantes: Story = {
  render: () => (
    <Panel>
      <div className={grid2}>
        <Alert variant="info" title="Nova CAV em análise" onClose={() => {}}>
          A versão enviada passa a valer depois da aprovação.
        </Alert>
        <Alert variant="success" title="Dados cadastrais salvos" onClose={() => {}}>
          As alterações já aparecem nos relatórios.
        </Alert>
        <Alert
          variant="warning"
          title="Logotipo não enviado"
          action={
            <Button variant="secondary" size="sm">
              Enviar imagem
            </Button>
          }
        >
          Os relatórios saem sem a identidade da usina.
        </Alert>
        <Alert variant="destructive" title="Não foi possível salvar">
          Latitude fora do intervalo permitido. Revise o campo e tente de novo.
        </Alert>
      </div>
      <Spec>.alert-info · .alert-ok · .alert-warn · .alert-err — mensagens fixas; para avisos passageiros use Toast</Spec>
    </Panel>
  ),
}

export const Emergencia: Story = {
  name: "Banner (PAE)",
  render: () => (
    <Panel>
      <Banner actionLabel="Ver plano">
        <strong>PAE acionado</strong> para a UHE Pimental.
      </Banner>
      <Spec>.banner — fundo PAE, texto branco · botão escurecido (black/20) para passar AA</Spec>
    </Panel>
  ),
}
