import { FileText, Moon, Plus, Sun } from "lucide-react"
import {
  Button,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Kbd,
  toast,
  useCommandShortcut,
  useTheme,
} from "rrdl-styles"

export default function Example() {
  const [open, setOpen] = useCommandShortcut("j")
  const { resolvedTheme, toggleTheme } = useTheme()
  const run = (label: string) => {
    setOpen(false)
    toast.info(label)
  }
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Abrir paleta <Kbd>Ctrl J</Kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="O que você quer fazer?" />
        <CommandEmpty>Nada encontrado.</CommandEmpty>
        <CommandList>
          <CommandGroup heading="Criar">
            <CommandItem onSelect={() => run("Novo projeto")}>
              <Plus aria-hidden="true" /> Novo projeto
            </CommandItem>
            <CommandItem onSelect={() => run("Novo relatório")}>
              <FileText aria-hidden="true" /> Novo relatório
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="Preferências">
            <CommandItem onSelect={() => { toggleTheme(); setOpen(false) }}>
              {resolvedTheme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
              {resolvedTheme === "dark" ? "Usar tema claro" : "Usar tema escuro"}
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
