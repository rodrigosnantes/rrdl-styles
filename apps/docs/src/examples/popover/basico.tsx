import { Info } from "lucide-react"
import { Button, Popover, PopoverContent, PopoverTrigger } from "rrdl-styles"

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary">
          <Info size={16} strokeWidth={1.9} aria-hidden="true" />
          Sobre os limites
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="text-sm font-semibold">Limites do plano Pro</div>
        <p className="mt-1 mb-0 text-[13px] text-foreground-2">20 usuários, 100 GB de armazenamento e 10 mil requisições por dia.</p>
      </PopoverContent>
    </Popover>
  )
}
