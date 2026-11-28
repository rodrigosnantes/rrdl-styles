import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Clock, TrendingUp } from "lucide-react"

import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Card, CardTitle, ListItem } from "@/components/ui/card"
import { Grid, Group, Panel, Spec } from "../doc"

const meta: Meta<typeof Skeleton> = {
  title: "Feedback/Skeleton",
  component: Skeleton,
}
export default meta

function LoadingCard() {
  const [loading, setLoading] = React.useState(true)
  return (
    <Card className="flex flex-col gap-2.5" aria-busy={loading}>
      <div className="mb-1 flex items-center justify-between">
        <CardTitle>CAV</CardTitle>
        <Button variant="ghost" size="sm" onClick={() => setLoading((l) => !l)}>
          {loading ? "Mostrar conteúdo" : "Mostrar skeleton"}
        </Button>
      </div>
      {loading ? (
        <>
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl border border-border py-3 pr-2.5 pl-3.5">
              <Skeleton className="size-9 rounded-[10px]" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-3 w-48" />
              </div>
              <Skeleton className="size-10 rounded-md" />
            </div>
          ))}
        </>
      ) : (
        <>
          <ListItem highlight icon={<TrendingUp strokeWidth={1.75} />} title="CAV vigente" description="Em uso" />
          <ListItem icon={<Clock strokeWidth={1.75} />} title="CAV anterior" description="Vigente até 04/04/2025" />
        </>
      )}
    </Card>
  )
}

export const Esqueleto: StoryObj = {
  name: "Exemplos",
  render: () => (
    <Panel>
      <Grid>
        <Group label="Lista (alterne)">
          <LoadingCard />
        </Group>
        <Group label="Formulário e tiles">
          <div className="flex flex-col gap-4" aria-busy="true">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-3.5 w-20" />
              <Skeleton className="h-11 w-full rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-[70px] rounded-xl" />
              <Skeleton className="h-[70px] rounded-xl" />
            </div>
            <div className="flex items-center gap-2.5">
              <Skeleton className="size-8 rounded-full" />
              <Skeleton className="h-3.5 w-28" />
            </div>
          </div>
        </Group>
      </Grid>
      <Spec>bg-muted + animate-pulse · copie alturas e raios reais · aria-busy no contêiner</Spec>
    </Panel>
  ),
}
