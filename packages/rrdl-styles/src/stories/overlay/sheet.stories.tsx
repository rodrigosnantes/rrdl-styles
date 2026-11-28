import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { Field, FieldGrid } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { NativeSelect } from "@/components/ui/native-select"
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  type SheetSide,
} from "@/components/ui/sheet"
import { toast } from "@/components/ui/sonner"
import { Panel, Row, Spec } from "../doc"

const meta: Meta<typeof Sheet> = {
  title: "Overlay/Sheet",
  component: Sheet,
}
export default meta
type Story = StoryObj<typeof Sheet>

function EditSheet({ side = "right", defaultOpen }: { side?: SheetSide; defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen ?? false)
  const label = { right: "Direita", left: "Esquerda", top: "Topo", bottom: "Base" }[side]
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="secondary">{label}</Button>
      </SheetTrigger>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>Editar localização</SheetTitle>
          <SheetDescription>Usada nos dados hidrológicos e no horário dos registros.</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <FieldGrid className={side === "top" || side === "bottom" ? "" : "grid-cols-1"}>
            <Field label="Cidade principal">
              <Input defaultValue="Altamira" />
            </Field>
            <Field label="Rio">
              <Input defaultValue="Xingu" />
            </Field>
            <Field label="Estado">
              <NativeSelect defaultValue="PA">
                <option>PA</option>
                <option>AM</option>
              </NativeSelect>
            </Field>
            <Field label="Latitude" required>
              <Input mono trailing="°" defaultValue="-3,437917" />
            </Field>
          </FieldGrid>
          <Field label="Observações">
            <Textarea placeholder="Descreva o motivo da alteração" />
          </Field>
        </SheetBody>
        <SheetFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancelar
          </Button>
          <Button
            onClick={() => {
              setOpen(false)
              toast.success("Alterações salvas", { description: "Dados cadastrais da UHE Pimental." })
            }}
          >
            Salvar
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export const Lados: Story = {
  render: () => (
    <Panel>
      <Row>
        <EditSheet side="right" />
        <EditSheet side="left" />
        <EditSheet side="top" />
        <EditSheet side="bottom" />
      </Row>
      <Spec>laterais 420px · topo/base até 85% da altura com raio 18 na borda livre · SheetHeader / SheetBody / SheetFooter</Spec>
    </Panel>
  ),
}

export const Aberto: Story = {
  tags: ["!autodocs"],
  name: "Aberto",
  render: () => <EditSheet defaultOpen />,
}
