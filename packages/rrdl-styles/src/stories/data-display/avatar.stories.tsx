import type { Meta, StoryObj } from "@storybook/react-vite"
import { Waves } from "lucide-react"

import { Avatar, AvatarGroup } from "@/components/ui/avatar"
import { Grid, Group, Panel, Row, Spec } from "../doc"

const meta: Meta<typeof Avatar> = {
  title: "Data display/Avatar",
  component: Avatar,
  args: { children: "D", name: "developer", size: "md", color: "brand", shape: "circle" },
  argTypes: {
    size: { control: "select", options: ["xs", "sm", "md", "lg", "xl"] },
    color: { control: "select", options: ["brand", "neutral", "inverse"] },
    shape: { control: "select", options: ["circle", "square"] },
    status: { control: "select", options: [undefined, "online", "away", "offline"] },
  },
}
export default meta
type Story = StoryObj<typeof Avatar>

export const Playground: Story = {}

export const Variantes: Story = {
  render: () => (
    <Panel>
      <Grid>
        <Group label="Tamanhos">
          <Row className="items-end gap-4">
            {(["xs", "sm", "md", "lg", "xl"] as const).map((s, i) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <Avatar size={s}>D</Avatar>
                <Spec>{[24, 32, 40, 56, 72][i]}</Spec>
              </div>
            ))}
          </Row>
        </Group>
        <Group label="Cores e status">
          <Row className="gap-4">
            <Avatar name="developer" status="online">
              D
            </Avatar>
            <Avatar name="OP" color="neutral" status="away">
              OP
            </Avatar>
            <Avatar name="AD" color="inverse" status="offline">
              AD
            </Avatar>
            <Avatar name="Usina" color="neutral" shape="square">
              <Waves strokeWidth={1.75} />
            </Avatar>
          </Row>
        </Group>
      </Grid>
      <Spec>.av · .av-xs/sm/lg/xl · .av-neutral · .av-inv · .av-sq · .st.on/away/off</Spec>
    </Panel>
  ),
}

export const Grupo: Story = {
  name: "AvatarGroup",
  render: () => (
    <Panel>
      <Grid>
        <Group label="Grupo">
          <AvatarGroup aria-label="4 pessoas e mais 3" extra={3}>
            <Avatar size="sm">D</Avatar>
            <Avatar size="sm" color="neutral">
              OP
            </Avatar>
            <Avatar size="sm" color="inverse">
              AD
            </Avatar>
            <Avatar size="sm">EN</Avatar>
          </AvatarGroup>
        </Group>
        <Group label="Com nome">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card py-2 pr-3.5 pl-2">
            <Avatar size="sm" status="online">
              D
            </Avatar>
            <span>
              <span className="block text-[13px] font-semibold">developer</span>
              <span className="block text-xs text-muted-foreground">Conta</span>
            </span>
          </span>
        </Group>
      </Grid>
      <Spec>.av-group — sobreposição de -8px e anel de 2px na cor do card</Spec>
    </Panel>
  ),
}
