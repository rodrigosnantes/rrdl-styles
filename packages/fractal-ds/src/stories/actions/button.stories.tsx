import type { Meta, StoryObj } from "@storybook/react-vite"
import { Download, MoreVertical, Pencil, Plus, Upload } from "lucide-react"

import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/tooltip"
import { Grid, Group, Panel, Row, Spec, Stack } from "../doc"

const meta: Meta<typeof Button> = {
  title: "Actions/Button",
  component: Button,
  args: { children: "Salvar alterações", variant: "primary", size: "md" },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost", "inverse", "destructive", "destructive-soft", "pae", "dashed"],
    },
    size: { control: "select", options: ["sm", "md", "lg", "icon", "icon-sm", "icon-lg"] },
  },
}
export default meta
type Story = StoryObj<typeof Button>

export const Playground: Story = {}

export const Variantes: Story = {
  render: () => (
    <Panel>
      <Group label="Variantes">
        <Row>
          <Button>Salvar alterações</Button>
          <Button variant="secondary">Trocar usina</Button>
          <Button variant="ghost">Descartar</Button>
          <Button variant="inverse">Enviar imagem</Button>
          <Button variant="destructive">Excluir</Button>
          <Button variant="destructive-soft">Remover versão</Button>
          <Button variant="pae">PAE</Button>
        </Row>
      </Group>
      <Group label="Área de envio">
        <Button variant="dashed" className="w-[220px]">
          <Plus size={16} strokeWidth={2} aria-hidden="true" />
          Enviar nova CAV
        </Button>
      </Group>
    </Panel>
  ),
}

export const Tamanhos: Story = {
  name: "Tamanhos e só ícone",
  render: () => (
    <Panel>
      <Grid>
        <Group label="Tamanhos">
          <Row>
            <Button size="sm">Pequeno 32</Button>
            <Button>Médio 40</Button>
            <Button size="lg">Grande 48</Button>
          </Row>
        </Group>
        <Group label="Com ícone">
          <Row>
            <Button>
              <Upload size={16} strokeWidth={2} aria-hidden="true" />
              Enviar CAV
            </Button>
            <Button variant="secondary">
              <Download size={16} strokeWidth={2} aria-hidden="true" />
              Baixar modelo
            </Button>
          </Row>
        </Group>
      </Grid>
      <Group label="Só ícone (sempre com aria-label + Tooltip)">
        <Row>
          <IconButton label="Editar" variant="secondary" size="icon-sm">
            <Pencil size={16} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
          <IconButton label="Editar" variant="secondary">
            <Pencil size={18} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
          <IconButton label="Editar" variant="secondary" size="icon-lg">
            <Pencil size={18} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
          <IconButton label="Mais ações">
            <MoreVertical size={18} aria-hidden="true" />
          </IconButton>
        </Row>
      </Group>
    </Panel>
  ),
}

const forced = {
  hover: {
    primary: "bg-primary-hover",
    secondary: "bg-muted border-border-strong",
    ghost: "bg-muted text-foreground",
    inverse: "bg-inverse-hover",
    destructive: "bg-destructive-solid-hover",
    pae: "bg-pae-hover",
  },
} as const

export const Estados: Story = {
  render: () => (
    <Panel>
      <Group label="Estados">
        <Row className="gap-5">
          <Stack label="padrão">
            <Button>Salvar</Button>
          </Stack>
          <Stack label="hover">
            <Button className={forced.hover.primary}>Salvar</Button>
          </Stack>
          <Stack label="foco">
            <Button className="ring-[3px] ring-ring">Salvar</Button>
          </Stack>
          <Stack label="carregando">
            <Button loading>Salvando…</Button>
          </Stack>
          <Stack label="desabilitado">
            <Button disabled>Salvar</Button>
          </Stack>
        </Row>
      </Group>
      <Group label="Hover forçado por variante">
        <Row>
          {(Object.keys(forced.hover) as (keyof typeof forced.hover)[]).map((v) => (
            <Stack key={v} label={v}>
              <Button variant={v} className={forced.hover[v]}>
                {v === "pae" ? "PAE" : "Botão"}
              </Button>
            </Stack>
          ))}
        </Row>
      </Group>
      <Group label="Desabilitado por variante">
        <Row>
          {(["primary", "secondary", "ghost", "inverse", "destructive", "pae"] as const).map((v) => (
            <Button key={v} variant={v} disabled>
              {v === "pae" ? "PAE" : v}
            </Button>
          ))}
        </Row>
      </Group>
      <Spec>.btn-primary · .btn-secondary · .btn-ghost · .btn-inverse · .btn-danger · .btn-danger-soft · .btn-pae · .btn-dashed</Spec>
    </Panel>
  ),
}
