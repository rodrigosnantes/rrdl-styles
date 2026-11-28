import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { ToastCard, toast } from "@/components/ui/sonner"
import { Group, Panel, Row, Spec } from "../doc"

const meta: Meta<typeof ToastCard> = {
  title: "Feedback/Toast",
  component: ToastCard,
}
export default meta
type Story = StoryObj<typeof ToastCard>

const grid2 = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-4"

export const Variantes: Story = {
  render: () => (
    <Panel>
      <div className={grid2}>
        <ToastCard variant="success" title="Alterações salvas" description="Dados cadastrais da UHE Pimental." onClose={() => {}} />
        <ToastCard variant="info" title="CAV anterior excluída" description={<a href="#">Desfazer</a>} onClose={() => {}} />
        <ToastCard variant="warning" title="Logotipo não enviado" description="Os relatórios saem sem a identidade da usina." onClose={() => {}} />
        <ToastCard variant="destructive" title="Falha no envio" description="O arquivo não pôde ser lido. Tente outro formato." onClose={() => {}} />
      </div>
      <Spec>.toast — 380px, raio 14, sombra lg · ícone 18px na cor semântica</Spec>
    </Panel>
  ),
}

export const Experimente: Story = {
  render: () => (
    <Panel>
      <Group label="Canto inferior direito · some em 4s · máximo 3 visíveis">
        <Row>
          <Button variant="secondary" size="sm" onClick={() => toast.success("Alterações salvas", { description: "Dados cadastrais da UHE Pimental." })}>
            Sucesso
          </Button>
          <Button variant="secondary" size="sm" onClick={() => toast.info("Nova CAV em análise", { description: "Você será avisado quando for aprovada." })}>
            Informativo
          </Button>
          <Button variant="secondary" size="sm" onClick={() => toast.warning("Logotipo não enviado")}>
            Atenção
          </Button>
          <Button variant="secondary" size="sm" onClick={() => toast.error("Falha no envio", { description: "O arquivo não pôde ser lido." })}>
            Erro
          </Button>
        </Row>
      </Group>
      <Spec>toast.success / info / warning / error — exige &lt;Toaster /&gt; uma vez no app</Spec>
    </Panel>
  ),
}
