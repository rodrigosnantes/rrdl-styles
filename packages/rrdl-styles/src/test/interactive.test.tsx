import * as React from "react"
import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import axe from "axe-core"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { IconButton, TooltipProvider } from "@/components/ui/tooltip"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FilterPopover } from "@/components/ui/popover"
import { DataTable } from "@/components/ui/data-table"
import { Calendar } from "@/components/ui/calendar"
import { DatePicker } from "@/components/ui/date-picker"
import { PlantSetupScreen } from "@/components/patterns/plant-setup"
import { ThemeProvider, useTheme } from "@/components/patterns/theme-provider"

describe("Overlays (teclado)", () => {
  it("Tooltip abre no foco do teclado", async () => {
    render(
      <TooltipProvider delayDuration={0}>
        <IconButton label="Baixar CAV">
          <svg />
        </IconButton>
      </TooltipProvider>
    )
    await userEvent.tab()
    expect(screen.getByRole("button", { name: "Baixar CAV" })).toHaveFocus()
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Baixar CAV")
  })

  it("Dialog abre, prende o foco e fecha com Esc devolvendo o foco", async () => {
    render(
      <Dialog>
        <DialogTrigger asChild>
          <Button>Abrir</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader closeButton>
            <DialogTitle>Cadastrar tipo de comentário</DialogTitle>
            <DialogDescription>Classifica os registros de operação.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    )
    const trigger = screen.getByRole("button", { name: "Abrir" })
    trigger.focus()
    await userEvent.keyboard("{Enter}")
    const dialog = await screen.findByRole("dialog", { name: "Cadastrar tipo de comentário" })
    expect(dialog).toContainElement(document.activeElement as HTMLElement)
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
    expect(trigger).toHaveFocus()
  })

  it("DropdownMenu navega com setas e seleciona com Enter", async () => {
    const onSelect = vi.fn()
    render(
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button>Ações</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Ver gráfico</DropdownMenuItem>
          <DropdownMenuItem onSelect={onSelect}>Baixar</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
    screen.getByRole("button", { name: "Ações" }).focus()
    await userEvent.keyboard("{Enter}")
    const menu = await screen.findByRole("menu")
    await userEvent.keyboard("{ArrowDown}")
    expect(within(menu).getByRole("menuitem", { name: "Baixar" })).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    expect(onSelect).toHaveBeenCalled()
  })

  it("Select abre pelo teclado e marca a opção", async () => {
    function Demo() {
      const [v, setV] = React.useState("PA")
      return (
        <Select value={v} onValueChange={setV}>
          <SelectTrigger aria-label="Estado">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="PA">PA</SelectItem>
            <SelectItem value="AM">AM</SelectItem>
          </SelectContent>
        </Select>
      )
    }
    render(<Demo />)
    const trigger = screen.getByRole("combobox", { name: "Estado" })
    trigger.focus()
    await userEvent.keyboard("{Enter}")
    const listbox = await screen.findByRole("listbox")
    expect(within(listbox).getByRole("option", { name: "PA" })).toHaveAttribute("aria-selected", "true")
    await userEvent.keyboard("{ArrowDown}{Enter}")
    await waitFor(() => expect(trigger).toHaveTextContent("AM"))
  })

  it("FilterPopover aplica só ao clicar em Aplicar", async () => {
    const onChange = vi.fn()
    render(
      <FilterPopover
        title="Status da CAV"
        options={[
          { value: "uso", label: "Em uso" },
          { value: "hist", label: "Histórico" },
        ]}
        value={["uso"]}
        onValueChange={onChange}
      />
    )
    await userEvent.click(screen.getByRole("button", { name: /filtros/i }))
    await userEvent.click(await screen.findByRole("checkbox", { name: "Histórico" }))
    expect(onChange).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole("button", { name: "Aplicar" }))
    expect(onChange).toHaveBeenCalledWith(["uso", "hist"])
  })
})

describe("DataTable", () => {
  const rows = [
    { id: "1", nome: "CAV vigente" },
    { id: "2", nome: "CAV anterior" },
    { id: "3", nome: "[Nova CAV]" },
  ]
  const setup = () =>
    render(
      <DataTable
        data={rows}
        columns={[{ id: "nome", header: "Versão", primary: true, cell: (r) => r.nome }]}
        getRowId={(r) => r.id}
        getRowLabel={(r) => r.nome}
        title="Versões da CAV"
        countLabel={(n) => `${n} versões`}
        selectedLabel={(n) => (n === 1 ? "1 selecionada" : `${n} selecionadas`)}
        selectable
        searchPlaceholder="Buscar versão"
      />
    )

  it("seleciona linhas pelo teclado e mostra estado parcial", async () => {
    setup()
    expect(screen.getByText("3 versões")).toBeInTheDocument()
    const row = screen.getByRole("checkbox", { name: "Selecionar CAV anterior" })
    row.focus()
    await userEvent.keyboard(" ")
    expect(screen.getByText("1 selecionada")).toBeInTheDocument()
    expect(screen.getByRole("checkbox", { name: "Selecionar todas" })).toHaveAttribute("aria-checked", "mixed")
    expect(row.closest("tr")).toHaveAttribute("data-state", "selected")
  })

  it("selecionar todas marca todas", async () => {
    setup()
    await userEvent.click(screen.getByRole("checkbox", { name: "Selecionar todas" }))
    expect(screen.getByText("3 selecionadas")).toBeInTheDocument()
  })

  it("busca filtra e atualiza o rodapé", async () => {
    setup()
    await userEvent.type(screen.getByRole("searchbox", { name: "Buscar versão" }), "anterior")
    expect(screen.getByText("Mostrando 1–1 de 1")).toBeInTheDocument()
  })
})

describe("Calendar / DatePicker", () => {
  it("usa pt-BR, domingo primeiro e marca hoje", () => {
    const { container } = render(<Calendar mode="single" />)
    const heads = Array.from(container.querySelectorAll("th")).map((th) => th.textContent)
    expect(heads).toEqual(["D", "S", "T", "Q", "Q", "S", "S"])
    expect(screen.getByText(format(new Date(), "yyyy"), { exact: false })).toBeInTheDocument()
  })

  it("DatePicker single fecha ao escolher e mostra dd/mm/aaaa", async () => {
    function Demo() {
      const [d, setD] = React.useState<Date | undefined>()
      return <DatePicker aria-label="Vigência" value={d} onValueChange={setD} defaultMonth={new Date(2026, 10, 1)} />
    }
    render(<Demo />)
    const trigger = screen.getByRole("button", { name: "Vigência" })
    expect(trigger).toHaveTextContent("dd/mm/aaaa")
    await userEvent.click(trigger)
    const dialog = await screen.findByRole("dialog")
    await userEvent.click(within(dialog).getByText("12"))
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
    expect(trigger).toHaveTextContent("12/11/2026")
  })
})

describe("ThemeProvider", () => {
  it("troca a classe .dark no <html> e salva", async () => {
    function Toggle() {
      const { resolvedTheme, toggleTheme } = useTheme()
      return <Button onClick={toggleTheme}>{resolvedTheme}</Button>
    }
    render(
      <ThemeProvider defaultTheme="light" storageKey="t">
        <Toggle />
      </ThemeProvider>
    )
    expect(document.documentElement).not.toHaveClass("dark")
    await userEvent.click(screen.getByRole("button", { name: "light" }))
    expect(document.documentElement).toHaveClass("dark")
    expect(localStorage.getItem("t")).toBe("dark")
  })
})

describe("Tela Setup da usina", () => {
  it("mostra a SaveBar ao editar e some ao descartar", async () => {
    render(<PlantSetupScreen />)
    expect(screen.queryByText(/não salva/)).not.toBeInTheDocument()
    const apelido = screen.getByLabelText("Apelido")
    await userEvent.type(apelido, "x")
    expect(screen.getByText("1 alteração não salva")).toBeInTheDocument()
    await userEvent.click(screen.getByRole("radio", { name: "PCH" }))
    expect(screen.getByText("2 alterações não salvas")).toBeInTheDocument()
    await userEvent.click(screen.getByRole("button", { name: "Descartar" }))
    expect(screen.queryByText(/não salva/)).not.toBeInTheDocument()
  })

  it("valida latitude ao salvar", async () => {
    render(<PlantSetupScreen />)
    const lat = screen.getByLabelText(/latitude/i)
    await userEvent.clear(lat)
    await userEvent.type(lat, "-93")
    await userEvent.click(screen.getByRole("button", { name: "Salvar" }))
    expect(lat).toHaveAttribute("aria-invalid", "true")
    expect(lat).toHaveAccessibleDescription("Use um valor entre -90 e 90.")
  })

  it("rota ativa tem aria-current=page", () => {
    render(<PlantSetupScreen />)
    expect(screen.getByRole("link", { name: "Operação de reservatório" })).toHaveAttribute("aria-current", "page")
  })

  it("não tem violações de acessibilidade (axe)", async () => {
    const { container } = render(<PlantSetupScreen />)
    const result = await axe.run(container, {
      // jsdom não calcula cores nem layout.
      rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
    })
    const violations = result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)
    expect(violations).toEqual([])
  })
})
