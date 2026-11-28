import { ArrowUpRight } from "lucide-react"
import { Button } from "rrdl-styles"

export default function Example() {
  return (
    <Button asChild variant="secondary">
      <a href="https://github.com/rodrigosnantes/rrdl-styles" target="_blank" rel="noreferrer">
        Ver no GitHub
        <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
      </a>
    </Button>
  )
}
