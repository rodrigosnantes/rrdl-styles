import { FileText, Settings, User } from "lucide-react"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut, toast } from "rrdl-styles"

export default function Example() {
  return (
    <Command className="w-full max-w-md">
      <CommandInput placeholder="Buscar ações…" />
      <CommandEmpty>Nada encontrado.</CommandEmpty>
      <CommandList>
        <CommandGroup heading="Páginas">
          <CommandItem onSelect={() => toast.info("Relatórios")}>
            <FileText aria-hidden="true" /> Relatórios
          </CommandItem>
          <CommandItem onSelect={() => toast.info("Perfil")}>
            <User aria-hidden="true" /> Perfil
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Ações">
          <CommandItem onSelect={() => toast.info("Configurações")} keywords={["preferências", "ajustes"]}>
            <Settings aria-hidden="true" /> Configurações
            <CommandShortcut>Ctrl ,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
