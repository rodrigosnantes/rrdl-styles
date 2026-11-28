import * as React from "react"
import { ArrowDownUp } from "lucide-react"
import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "rrdl-styles"

export default function Example() {
  const [ordem, setOrdem] = React.useState("recentes")
  const [arquivados, setArquivados] = React.useState(false)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary">
          <ArrowDownUp size={16} strokeWidth={1.9} aria-hidden="true" />
          Exibição
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[240px]">
        <DropdownMenuLabel>Ordenar por</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={ordem} onValueChange={setOrdem}>
          <DropdownMenuRadioItem value="recentes">Mais recentes</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="nome">Nome</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="atividade">Atividade</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={arquivados} onCheckedChange={setArquivados}>
          Mostrar arquivados
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
