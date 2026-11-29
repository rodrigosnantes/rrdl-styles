import * as React from "react"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Dialog as DialogPrimitive } from "radix-ui"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Segmented, SegmentedItem } from "@/components/ui/toggle-group"
import { Switch } from "@/components/ui/switch"
import { SaveBar } from "@/components/ui/save-bar"

// As animações são puladas no setup (MotionGlobalConfig.skipAnimations): aqui
// verificamos o comportamento — montar, desmontar após a saída, estado e foco.

describe("Animações (motion): overlays", () => {
  it("Dialog: fecha com Esc e desmonta o conteúdo depois da saída", async () => {
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Abrir</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Novo usuário</DialogTitle>
        </DialogContent>
      </Dialog>
    )
    await userEvent.click(screen.getByRole("button", { name: "Abrir" }))
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
    expect(screen.getByRole("button", { name: "Abrir" })).toHaveFocus()
  })

  it("Dialog controlado: respeita `open` e avisa `onOpenChange`", async () => {
    const onOpenChange = vi.fn()
    function Controlled() {
      const [open, setOpen] = React.useState(true)
      return (
        <Dialog
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next)
            setOpen(next)
          }}
        >
          <DialogContent>
            <DialogTitle>Controlado</DialogTitle>
          </DialogContent>
        </Dialog>
      )
    }
    render(<Controlled />)
    expect(await screen.findByRole("dialog")).toBeInTheDocument()
    await userEvent.keyboard("{Escape}")
    expect(onOpenChange).toHaveBeenCalledWith(false)
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
  })

  it("DialogContent fora do Dialog do rrdl (Radix puro) continua funcionando", async () => {
    render(
      <DialogPrimitive.Root defaultOpen>
        <DialogContent>
          <DialogTitle>Radix puro</DialogTitle>
        </DialogContent>
      </DialogPrimitive.Root>
    )
    const dialog = await screen.findByRole("dialog")
    // Sem o Root do rrdl, a centralização volta para as classes.
    expect(dialog.className).toContain("-translate-x-1/2")
  })

  it("AlertDialog e Sheet desmontam ao fechar", async () => {
    render(
      <>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button>Excluir</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogTitle>Excluir?</AlertDialogTitle>
            <AlertDialogCancel />
          </AlertDialogContent>
        </AlertDialog>
        <Sheet>
          <SheetTrigger asChild>
            <Button>Detalhes</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetTitle>Detalhes</SheetTitle>
          </SheetContent>
        </Sheet>
      </>
    )
    await userEvent.click(screen.getByRole("button", { name: "Excluir" }))
    expect(await screen.findByRole("alertdialog")).toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Cancelar" }))
    await waitFor(() => expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument())

    await userEvent.click(screen.getByRole("button", { name: "Detalhes" }))
    expect(await screen.findByRole("dialog")).toHaveAttribute("data-side", "right")
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
  })

  it("Popover e DropdownMenu desmontam ao fechar", async () => {
    render(
      <>
        <Popover>
          <PopoverTrigger asChild>
            <Button>Filtros</Button>
          </PopoverTrigger>
          <PopoverContent>Conteúdo do popover</PopoverContent>
        </Popover>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>Ações</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Editar</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </>
    )
    await userEvent.click(screen.getByRole("button", { name: "Filtros" }))
    expect(await screen.findByText("Conteúdo do popover")).toBeInTheDocument()
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByText("Conteúdo do popover")).not.toBeInTheDocument())

    await userEvent.click(screen.getByRole("button", { name: "Ações" }))
    await userEvent.click(await screen.findByRole("menuitem", { name: "Editar" }))
    await waitFor(() => expect(screen.queryByRole("menu")).not.toBeInTheDocument())
  })
})

describe("Animações (motion): controles", () => {
  it("Tabs: o indicador acompanha a aba ativa", async () => {
    render(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">Geral</TabsTrigger>
          <TabsTrigger value="b">Permissões</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Conteúdo A</TabsContent>
        <TabsContent value="b">Conteúdo B</TabsContent>
      </Tabs>
    )
    const indicatorIn = (name: string) =>
      screen.getByRole("tab", { name }).querySelector("[data-slot=tabs-indicator]")
    expect(indicatorIn("Geral")).not.toBeNull()
    expect(indicatorIn("Permissões")).toBeNull()
    await userEvent.click(screen.getByRole("tab", { name: "Permissões" }))
    expect(indicatorIn("Permissões")).not.toBeNull()
    expect(indicatorIn("Geral")).toBeNull()
    expect(screen.getByText("Conteúdo B")).toBeVisible()
  })

  it("Segmented: o fundo acompanha a opção ativa e não desmarca", async () => {
    const onValueChange = vi.fn()
    render(
      <Segmented defaultValue="all" onValueChange={onValueChange} aria-label="Filtro">
        <SegmentedItem value="all">Todos</SegmentedItem>
        <SegmentedItem value="on">Ativos</SegmentedItem>
      </Segmented>
    )
    const indicatorIn = (name: string) =>
      screen.getByRole("radio", { name }).querySelector("[data-slot=segmented-indicator]")
    expect(indicatorIn("Todos")).not.toBeNull()
    await userEvent.click(screen.getByRole("radio", { name: "Ativos" }))
    expect(onValueChange).toHaveBeenCalledWith("on")
    expect(indicatorIn("Ativos")).not.toBeNull()
    await userEvent.click(screen.getByRole("radio", { name: "Ativos" }))
    expect(screen.getByRole("radio", { name: "Ativos" })).toHaveAttribute("data-state", "on")
  })

  it("Switch: alterna (controlado e não controlado)", async () => {
    const onCheckedChange = vi.fn()
    render(
      <>
        <Switch aria-label="Livre" onCheckedChange={onCheckedChange} />
        <Switch aria-label="Fixo" checked />
      </>
    )
    await userEvent.click(screen.getByRole("switch", { name: "Livre" }))
    expect(screen.getByRole("switch", { name: "Livre" })).toHaveAttribute("aria-checked", "true")
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    await userEvent.click(screen.getByRole("switch", { name: "Fixo" }))
    expect(screen.getByRole("switch", { name: "Fixo" })).toHaveAttribute("aria-checked", "true")
  })

  it("SaveBar: aparece com alterações e some ao zerar", async () => {
    const { rerender } = render(<SaveBar count={2} onSave={() => {}} onDiscard={() => {}} />)
    expect(screen.getByRole("status")).toHaveTextContent("2 alterações não salvas")
    rerender(<SaveBar count={0} onSave={() => {}} onDiscard={() => {}} />)
    await waitFor(() => expect(screen.queryByRole("status")).not.toBeInTheDocument())
  })
})
