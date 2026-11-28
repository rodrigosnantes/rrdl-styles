import { Inbox, Plus } from "lucide-react"
import { Button, Card, EmptyState } from "rrdl-styles"

export default function Example() {
  return (
    <Card className="flex min-h-[220px] w-full max-w-md items-center justify-center">
      <EmptyState
        icon={<Inbox strokeWidth={1.75} />}
        title="Nenhuma integração"
        description="Conecte um serviço para receber dados automaticamente."
        action={
          <Button variant="secondary" size="sm">
            <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
            Adicionar integração
          </Button>
        }
      />
    </Card>
  )
}
