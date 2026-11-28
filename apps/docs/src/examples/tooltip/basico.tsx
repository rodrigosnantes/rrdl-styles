import { CircleHelp, Copy } from "lucide-react"
import { Button, IconButton, Tooltip, TooltipContent, TooltipTrigger } from "rrdl-styles"

export default function Example() {
  return (
    <>
      <IconButton label="Copiar link" variant="secondary">
        <Copy size={18} strokeWidth={1.75} aria-hidden="true" />
      </IconButton>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label="O que é um workspace?">
            <CircleHelp size={16} strokeWidth={1.9} aria-hidden="true" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right" wide>
          Um workspace agrupa projetos, pessoas e cobrança da sua empresa.
        </TooltipContent>
      </Tooltip>
    </>
  )
}
