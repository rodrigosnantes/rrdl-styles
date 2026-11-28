import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowLeftRight, Gauge, LayoutDashboard, Moon, Settings, Sun, Waves } from "lucide-react"

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  useCommandShortcut,
} from "@/components/ui/command"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { toast } from "@/components/ui/sonner"
import { useTheme } from "@/components/patterns/theme-provider"
import { Group, Panel, Spec } from "../doc"

const meta: Meta<typeof Command> = {
  title: "Navigation/Command",
  component: Command,
}
export default meta

function PaletteItems({ onRun }: { onRun: (label: string) => void }) {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <>
      <CommandInput placeholder="Buscar usinas, telas e ações…" />
      <CommandEmpty>Nada encontrado.</CommandEmpty>
      <CommandList>
        <CommandGroup heading="Usinas">
          <CommandItem onSelect={() => onRun("UHE Pimental")}>
            <Waves strokeWidth={1.75} aria-hidden="true" />
            UHE Pimental
          </CommandItem>
          <CommandItem onSelect={() => onRun("[Usina 2]")}>
            <Waves strokeWidth={1.75} aria-hidden="true" />
            [Usina 2]
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Telas">
          <CommandItem onSelect={() => onRun("Operação de reservatório")}>
            <Gauge strokeWidth={1.75} aria-hidden="true" />
            Operação de reservatório
          </CommandItem>
          <CommandItem onSelect={() => onRun("Setup da usina")} keywords={["configuração", "cadastro"]}>
            <Settings strokeWidth={1.75} aria-hidden="true" />
            Setup da usina
            <CommandShortcut>G S</CommandShortcut>
          </CommandItem>
          <CommandItem disabled>
            <LayoutDashboard strokeWidth={1.75} aria-hidden="true" />
            Painel geral (sem acesso)
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Ações">
          <CommandItem onSelect={() => onRun("Trocar usina")}>
            <ArrowLeftRight strokeWidth={1.75} aria-hidden="true" />
            Trocar usina
          </CommandItem>
          <CommandItem onSelect={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            {resolvedTheme === "dark" ? <Sun strokeWidth={1.75} aria-hidden="true" /> : <Moon strokeWidth={1.75} aria-hidden="true" />}
            {resolvedTheme === "dark" ? "Usar tema claro" : "Usar tema escuro"}
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </>
  )
}

function PaletteDemo({ defaultOpen }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useCommandShortcut()
  React.useEffect(() => {
    if (defaultOpen) setOpen(true)
  }, [defaultOpen, setOpen])
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Abrir paleta <Kbd>⌘K</Kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <PaletteItems
          onRun={(label) => {
            setOpen(false)
            toast.info(label, { description: "Comando executado." })
          }}
        />
      </CommandDialog>
    </>
  )
}

export const Paleta: StoryObj = {
  name: "Paleta ⌘K e inline",
  render: () => (
    <Panel>
      <Group label="Ctrl+K / ⌘K ou clique">
        <PaletteDemo />
      </Group>
      <Group label="Inline">
        <Command className="max-w-[420px]">
          <PaletteItems onRun={(l) => toast.info(l)} />
        </Command>
      </Group>
      <Spec>cmdk · busca com teclado (↑ ↓ Enter) · grupos em Overline · itens .opt · vazio</Spec>
    </Panel>
  ),
}

export const PaletaAberta: StoryObj = {
  tags: ["!autodocs"],
  name: "Paleta aberta",
  render: () => <PaletteDemo defaultOpen />,
}
