import type { Meta, StoryObj } from "@storybook/react-vite"
import { Clock, Download, MessageSquare, Plus, TrendingUp } from "lucide-react"

import {
  Card,
  CardDescription,
  CardGrid,
  CardTitle,
  EmptyState,
  ListItem,
  SettingsCard,
  StatTile,
} from "@/components/ui/card"
import { Field, FieldGrid } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/tooltip"
import { Spec } from "../doc"

const meta: Meta<typeof Card> = {
  title: "Data display/Card",
  component: Card,
}
export default meta
type Story = StoryObj<typeof Card>

export const Basico: Story = {
  name: "Card",
  render: () => (
    <div className="flex flex-col gap-3">
      <Card className="max-w-md">
        <CardTitle>Localização</CardTitle>
        <CardDescription>Usada nos dados hidrológicos e no horário dos registros.</CardDescription>
      </Card>
      <Spec>.card — raio 18, p-6 (p-7 em configuração, p-5 no mobile)</Spec>
    </div>
  ),
}

export const Configuracao: Story = {
  name: "SettingsCard",
  render: () => (
    <div className="flex flex-col gap-3">
      <SettingsCard title="Identificação" description="Explicação à esquerda, campos à direita. Empilha em telas estreitas.">
        <FieldGrid>
          <Field label="Nome">
            <Input defaultValue="UHE PIMENTAL" />
          </Field>
          <Field label="Apelido">
            <Input defaultValue="Pimental" />
          </Field>
        </FieldGrid>
      </SettingsCard>
      <Spec>colunas flex-[1_1_220px] max-w-[300px] e flex-[999_1_380px]</Spec>
    </div>
  ),
}

export const Resumo: Story = {
  name: "StatTile",
  render: () => (
    <div className="flex flex-col gap-3">
      <CardGrid>
        <StatTile label="Coordenadas" value="-3,437917, -51,947476" mono />
        <StatTile label="CAV" value="Vigente em uso" status="success" />
        <StatTile label="Logotipo" value="Não enviado" status="warning" />
        <StatTile label="Tipos de comentários" value="Nenhum cadastrado" status="neutral" />
      </CardGrid>
      <Spec>.tile — rótulo 12/500, valor 14/600 com bolinha de status de 8px</Spec>
    </div>
  ),
}

export const Itens: Story = {
  name: "ListItem",
  render: () => (
    <Card className="flex max-w-lg flex-col gap-2.5">
      <ListItem
        highlight
        icon={<TrendingUp strokeWidth={1.75} />}
        title="CAV vigente"
        description="Em uso"
        actions={
          <IconButton label="Baixar CAV vigente">
            <Download size={18} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
        }
      />
      <ListItem
        icon={<Clock strokeWidth={1.75} />}
        title="CAV anterior"
        description="Vigente até 04/04/2025"
        actions={
          <IconButton label="Baixar CAV anterior">
            <Download size={18} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
        }
      />
      <Spec>.item · .item.hl (destaque) · .badge-ico</Spec>
    </Card>
  ),
}

export const Vazio: Story = {
  name: "EmptyState",
  render: () => (
    <Card className="flex min-h-[220px] max-w-lg items-center justify-center">
      <EmptyState
        icon={<MessageSquare strokeWidth={1.75} />}
        title="Nenhum tipo cadastrado"
        description="Explica o que falta e oferece a ação."
        action={
          <Button variant="secondary" size="sm">
            <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
            Cadastrar tipo
          </Button>
        }
      />
    </Card>
  ),
}
