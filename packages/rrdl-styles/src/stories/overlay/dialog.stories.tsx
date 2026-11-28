import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field } from "@/components/ui/field"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Panel, Spec } from "../doc"

const meta: Meta<typeof Dialog> = {
  title: "Overlay/Dialog",
  component: Dialog,
}
export default meta
type Story = StoryObj<typeof Dialog>

function FormDialog({ open }: { open?: boolean }) {
  return (
    <Dialog defaultOpen={open}>
      <DialogTrigger asChild>
        <Button variant="secondary">Cadastrar tipo</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader closeButton>
          <DialogTitle>Cadastrar tipo de comentário</DialogTitle>
          <DialogDescription>Classifica os registros de operação.</DialogDescription>
        </DialogHeader>
        <Field label="Nome" required>
          <Input placeholder="Ex.: Manobra de comporta" />
        </Field>
        <Field label="Descrição">
          <Textarea className="min-h-20" placeholder="Opcional" />
        </Field>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>
          <Button>Cadastrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export const Formulario: Story = {
  name: "Formulário curto",
  render: () => (
    <Panel>
      <FormDialog />
      <Spec>.dlg — 460px, raio 18, p-6 · fechar no topo · foca o primeiro campo ao abrir · para confirmações irreversíveis use Alert Dialog</Spec>
    </Panel>
  ),
}

export const Aberto: Story = {
  tags: ["!autodocs"],
  name: "Aberto",
  render: () => <FormDialog open />,
}
