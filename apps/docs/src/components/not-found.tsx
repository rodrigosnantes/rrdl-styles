import { Link } from "react-router"
import { FileQuestion } from "lucide-react"
import { Button, EmptyState } from "rrdl-styles"

export function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-16">
      <EmptyState
        icon={<FileQuestion strokeWidth={1.75} />}
        title="Página não encontrada"
        description="O endereço pode ter mudado. Use a busca ou volte para o início."
        action={
          <Button asChild variant="secondary" size="sm">
            <Link to="/">Ir para o início</Link>
          </Button>
        }
      />
    </div>
  )
}
