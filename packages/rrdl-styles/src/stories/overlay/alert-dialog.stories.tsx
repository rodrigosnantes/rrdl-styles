import type { Meta, StoryObj } from "@storybook/react-vite"
import { Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { toast } from "@/components/ui/sonner"
import { Panel, Spec } from "../doc"

const meta: Meta<typeof AlertDialog> = {
  title: "Overlay/Alert Dialog",
  component: AlertDialog,
}
export default meta
type Story = StoryObj<typeof AlertDialog>

function DeleteConfirm({ open }: { open?: boolean }) {
  return (
    <AlertDialog defaultOpen={open}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive-soft">Excluir CAV anterior</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader
          icon={
            <AlertDialogIcon variant="destructive">
              <Trash2 strokeWidth={1.8} />
            </AlertDialogIcon>
          }
        >
          <AlertDialogTitle>Excluir CAV anterior?</AlertDialogTitle>
          <AlertDialogDescription>
            A versão vigente até 04/04/2025 sai do histórico. Essa ação não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel />
          <AlertDialogAction onClick={() => toast.success("CAV anterior excluída", { description: "A versão saiu do histórico." })}>
            Excluir
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export const Confirmacao: Story = {
  name: "Confirmação destrutiva",
  render: () => (
    <Panel>
      <DeleteConfirm />
      <Spec>.dlg + .dlg-ico destrutivo · "Cancelar" secondary + ação destructive · não fecha clicando fora</Spec>
    </Panel>
  ),
}

export const Aberto: Story = {
  tags: ["!autodocs"],
  name: "Aberto",
  render: () => <DeleteConfirm open />,
}
