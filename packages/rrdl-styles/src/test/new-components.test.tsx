import * as React from "react"
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandDialog } from "@/components/ui/command"
import { Sheet, SheetBody, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { Field } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

describe("ContextMenu", () => {
  it("abre com o clique direito e executa o item pelo teclado", async () => {
    const onSelect = vi.fn()
    render(
      <ContextMenu>
        <ContextMenuTrigger>CAV anterior</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Ver gráfico</ContextMenuItem>
          <ContextMenuItem variant="destructive" onSelect={onSelect}>
            Excluir
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    )
    fireEvent.contextMenu(screen.getByText("CAV anterior"))
    const menu = await screen.findByRole("menu")
    await userEvent.keyboard("{ArrowDown}{ArrowDown}")
    expect(within(menu).getByRole("menuitem", { name: "Excluir" })).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    expect(onSelect).toHaveBeenCalled()
  })
})

describe("Command", () => {
  const setup = (onSelect = vi.fn()) =>
    render(
      <Command label="Paleta">
        <CommandInput placeholder="Buscar" />
        <CommandList>
          <CommandEmpty>Nada encontrado.</CommandEmpty>
          <CommandGroup heading="Telas">
            <CommandItem onSelect={() => onSelect("op")}>Operação de reservatório</CommandItem>
            <CommandItem onSelect={() => onSelect("setup")} keywords={["configuração"]}>
              Setup da usina
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    )

  it("filtra pelo texto e pelas palavras-chave", async () => {
    setup()
    const input = screen.getByPlaceholderText("Buscar")
    await userEvent.type(input, "configura")
    expect(screen.getByRole("option", { name: "Setup da usina" })).toBeInTheDocument()
    expect(screen.queryByRole("option", { name: "Operação de reservatório" })).not.toBeInTheDocument()
    await userEvent.clear(input)
    await userEvent.type(input, "xyz")
    expect(screen.getByText("Nada encontrado.")).toBeInTheDocument()
  })

  it("só esmaece itens realmente desabilitados (cmdk usa data-disabled=false)", () => {
    render(
      <Command label="Paleta">
        <CommandList>
          <CommandItem>Ativo</CommandItem>
          <CommandItem disabled>Bloqueado</CommandItem>
        </CommandList>
      </Command>
    )
    const enabled = screen.getByRole("option", { name: "Ativo" })
    expect(enabled).toHaveAttribute("data-disabled", "false")
    expect(enabled.className).not.toMatch(/(^|\s)data-\[disabled\]:opacity-45/)
    expect(enabled.className).toMatch(/data-\[disabled=true\]:opacity-45/)
  })

  it("navega com setas e executa com Enter", async () => {
    const onSelect = vi.fn()
    setup(onSelect)
    await userEvent.click(screen.getByPlaceholderText("Buscar"))
    await userEvent.keyboard("{ArrowDown}{Enter}")
    expect(onSelect).toHaveBeenCalledWith("setup")
  })

  it("CommandDialog tem título acessível e foca a busca", async () => {
    render(
      <CommandDialog open onOpenChange={() => {}}>
        <CommandInput placeholder="Buscar" />
        <CommandList>
          <CommandItem>Setup da usina</CommandItem>
        </CommandList>
      </CommandDialog>
    )
    expect(await screen.findByRole("dialog", { name: "Paleta de comandos" })).toBeInTheDocument()
    await waitFor(() => expect(screen.getByPlaceholderText("Buscar")).toHaveFocus())
  })
})

describe("Sheet", () => {
  it("abre, foca o primeiro campo e fecha com Esc", async () => {
    render(
      <Sheet>
        <SheetTrigger asChild>
          <Button>Editar</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Editar localização</SheetTitle>
            <SheetDescription>Descrição</SheetDescription>
          </SheetHeader>
          <SheetBody>
            <Field label="Cidade principal">
              <Input defaultValue="Altamira" />
            </Field>
          </SheetBody>
        </SheetContent>
      </Sheet>
    )
    await userEvent.click(screen.getByRole("button", { name: "Editar" }))
    const dialog = await screen.findByRole("dialog", { name: "Editar localização" })
    expect(dialog).toHaveAttribute("data-side", "right")
    await waitFor(() => expect(screen.getByLabelText("Cidade principal")).toHaveFocus())
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
  })
})

describe("HoverCard", () => {
  it("abre no foco do teclado", async () => {
    render(
      <HoverCard openDelay={0}>
        <HoverCardTrigger href="#">UHE Pimental</HoverCardTrigger>
        <HoverCardContent>Rio Xingu</HoverCardContent>
      </HoverCard>
    )
    await userEvent.tab()
    expect(await screen.findByText("Rio Xingu")).toBeInTheDocument()
  })
})

describe("NavigationMenu", () => {
  it("abre o painel pelo teclado e marca o link ativo", async () => {
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Módulos</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#" active>
                RESOP
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    )
    const trigger = screen.getByRole("button", { name: "Módulos" })
    trigger.focus()
    await userEvent.keyboard("{Enter}")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(await screen.findByRole("link", { name: "RESOP" })).toHaveAttribute("aria-current", "page")
  })
})

describe("Progress / Spinner / Separator / Skeleton / ScrollArea", () => {
  it("Progress expõe valor e rótulo", () => {
    render(<Progress label="Enviando nova CAV" value={62} showValue description="25 de 40 linhas" />)
    const bar = screen.getByRole("progressbar", { name: "Enviando nova CAV" })
    expect(bar).toHaveAttribute("aria-valuenow", "62")
    expect(bar).toHaveAccessibleDescription("25 de 40 linhas")
    expect(screen.getByText("62%")).toBeInTheDocument()
  })

  it("Progress sem valor é indeterminado", () => {
    render(<Progress aria-label="Processando" />)
    expect(screen.getByRole("progressbar", { name: "Processando" })).not.toHaveAttribute("aria-valuenow")
  })

  it("Spinner com label é anunciado; sem label é decorativo", () => {
    const { container } = render(
      <>
        <Spinner label="Carregando versões" />
        <Spinner />
      </>
    )
    expect(screen.getByRole("status", { name: "Carregando versões" })).toBeInTheDocument()
    expect(container.querySelectorAll("[aria-hidden=true][data-slot=spinner]")).toHaveLength(1)
  })

  it("Separator decorativo, semântico e com texto", () => {
    render(
      <>
        <Separator />
        <Separator decorative={false} orientation="vertical" />
        <Separator label="ou" />
      </>
    )
    const seps = screen.getAllByRole("separator")
    expect(seps).toHaveLength(1)
    expect(seps[0]).toHaveAttribute("aria-orientation", "vertical")
    expect(screen.getByText("ou")).toBeInTheDocument()
  })

  it("Skeleton é escondido de leitores de tela", () => {
    const { container } = render(<Skeleton className="h-4" />)
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true")
  })

  it("ScrollArea tem viewport focável", () => {
    render(
      <ScrollArea aria-label="Histórico" className="h-20">
        <p>Conteúdo</p>
      </ScrollArea>
    )
    expect(screen.getByText("Conteúdo").closest("[data-slot=scroll-area-viewport]")).toHaveAttribute("tabindex", "0")
  })
})

describe("Textarea", () => {
  it("conta os caracteres e respeita o Field", async () => {
    render(
      <Field label="Motivo" description="Aparece no histórico.">
        <Textarea maxLength={20} showCount />
      </Field>
    )
    const ta = screen.getByLabelText("Motivo")
    expect(ta).toHaveAccessibleDescription("Aparece no histórico.")
    expect(screen.getByText("0/20")).toBeInTheDocument()
    await userEvent.type(ta, "Ajuste")
    expect(screen.getByText("6/20")).toBeInTheDocument()
  })

  it("controlado: conta pelo value", () => {
    function Demo() {
      const [v] = React.useState("abc")
      return <Textarea aria-label="t" maxLength={10} showCount value={v} readOnly />
    }
    render(<Demo />)
    expect(screen.getByText("3/10")).toBeInTheDocument()
  })
})
