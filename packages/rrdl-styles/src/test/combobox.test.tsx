import * as React from "react"
import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { Combobox, MultiCombobox, type ComboboxOption } from "@/components/ui/combobox"
import { Field } from "@/components/ui/field"

const options: ComboboxOption[] = [
  { value: "pimental", label: "UHE Pimental", description: "Rio Xingu", keywords: ["xingu"] },
  { value: "u2", label: "Usina Dois" },
  { value: "u3", label: "Usina Três", disabled: true },
]

function Single(props: Partial<React.ComponentProps<typeof Combobox>>) {
  const [v, setV] = React.useState<string | undefined>(props.defaultValue)
  return (
    <Field label="Usina" error={props["aria-invalid"] ? "Escolha uma usina." : undefined}>
      {(p) => <Combobox {...p} options={options} value={v} onValueChange={setV} clearable {...props} />}
    </Field>
  )
}

describe("Combobox", () => {
  it("abre pelo teclado, foca a busca, filtra por palavra-chave e escolhe com Enter", async () => {
    render(<Single />)
    const trigger = screen.getByRole("combobox", { name: /usina/i })
    expect(trigger).toHaveAttribute("aria-expanded", "false")
    trigger.focus()
    await userEvent.keyboard("{Enter}")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    const search = await screen.findByPlaceholderText("Buscar…")
    await waitFor(() => expect(search).toHaveFocus())
    await userEvent.type(search, "xingu")
    const listbox = screen.getByRole("listbox")
    expect(within(listbox).getAllByRole("option")).toHaveLength(1)
    await userEvent.keyboard("{Enter}")
    await waitFor(() => expect(screen.queryByRole("listbox")).not.toBeInTheDocument())
    expect(trigger).toHaveTextContent("UHE Pimental")
    // O nome acessível inclui o rótulo e o valor escolhido.
    expect(trigger).toHaveAccessibleName("Usina UHE Pimental")
  })

  it("mostra o vazio e não deixa escolher item desabilitado", async () => {
    const onChange = vi.fn()
    render(<Combobox aria-label="Usina" options={options} onValueChange={onChange} />)
    await userEvent.click(screen.getByRole("combobox", { name: "Usina" }))
    await userEvent.click(screen.getByRole("option", { name: "Usina Três" }))
    expect(onChange).not.toHaveBeenCalled()
    await userEvent.type(screen.getByPlaceholderText("Buscar…"), "zzz")
    expect(screen.getByText("Nada encontrado.")).toBeInTheDocument()
  })

  it("limpa com o botão X", async () => {
    render(<Single defaultValue="u2" />)
    expect(screen.getByRole("combobox")).toHaveTextContent("Usina Dois")
    await userEvent.click(screen.getByRole("button", { name: "Limpar Usina Dois" }))
    expect(screen.getByRole("combobox")).toHaveTextContent("Selecione")
  })

  it("recebe aria-invalid e a mensagem do Field", () => {
    render(<Single aria-invalid />)
    const trigger = screen.getByRole("combobox")
    expect(trigger).toHaveAttribute("aria-invalid", "true")
    expect(trigger).toHaveAccessibleDescription("Escolha uma usina.")
  })

  it("mostra carregando", async () => {
    render(<Combobox aria-label="Cidade" options={[]} loading />)
    await userEvent.click(screen.getByRole("combobox", { name: "Cidade" }))
    expect(screen.getByRole("status")).toHaveTextContent("Carregando")
  })
})

describe("MultiCombobox", () => {
  function Multi() {
    const [v, setV] = React.useState<string[]>(["pimental"])
    return (
      <Field label="Usinas">
        {(p) => <MultiCombobox {...p} options={options} value={v} onValueChange={setV} />}
      </Field>
    )
  }

  it("marca várias, mantém a lista aberta e remove pelo chip", async () => {
    render(<Multi />)
    const trigger = screen.getByRole("combobox", { name: /usinas/i })
    expect(trigger).toHaveAccessibleName("Usinas 1 selecionado: UHE Pimental")
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole("option", { name: "Usina Dois" }))
    expect(screen.getByRole("listbox")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Remover Usina Dois" })).toBeInTheDocument()
    await userEvent.keyboard("{Escape}")
    await userEvent.click(screen.getByRole("button", { name: "Remover UHE Pimental" }))
    expect(trigger).toHaveAccessibleName("Usinas 1 selecionado: Usina Dois")
  })
})

describe("Filtro de busca", () => {
  it("usa trechos (não letras soltas) e ignora acentos", async () => {
    const fusos: ComboboxOption[] = [
      { value: "America/Recife", label: "America/Recife" },
      { value: "America/Rio_Branco", label: "America/Rio_Branco", keywords: ["acre"] },
      { value: "America/Belem", label: "Belém" },
    ]
    render(<Combobox aria-label="Fuso" options={fusos} />)
    await userEvent.click(screen.getByRole("combobox", { name: "Fuso" }))
    const search = screen.getByPlaceholderText("Buscar…")
    await userEvent.type(search, "acre")
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["America/Rio_Branco"])
    await userEvent.clear(search)
    await userEvent.type(search, "belem")
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Belém"])
  })
})
