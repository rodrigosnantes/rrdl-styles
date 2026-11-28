import * as React from "react"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { Button } from "@/components/ui/button"
import { Badge, FilterChip } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/ui/field"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { Segmented, SegmentedItem } from "@/components/ui/toggle-group"
import { SaveBar } from "@/components/ui/save-bar"
import { Alert, Banner } from "@/components/ui/alert"
import { Avatar } from "@/components/ui/avatar"
import { StatTile, ListItem } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

describe("Button", () => {
  const variants = ["primary", "secondary", "ghost", "inverse", "destructive", "destructive-soft", "pae", "dashed"] as const
  it.each(variants)("renderiza a variante %s", (variant) => {
    render(<Button variant={variant}>Ação</Button>)
    const btn = screen.getByRole("button", { name: /ação/i })
    expect(btn).toHaveAttribute("data-variant", variant)
    expect(btn).toHaveAttribute("type", "button")
  })

  it.each(["sm", "md", "lg"] as const)("aplica a altura do tamanho %s", (size) => {
    render(<Button size={size}>Ação</Button>)
    const h = { sm: "h-8", md: "h-10", lg: "h-12" }[size]
    expect(screen.getByRole("button")).toHaveClass(h)
  })

  it("PAE sempre mostra o ícone de alerta", () => {
    const { container } = render(<Button variant="pae">PAE</Button>)
    expect(container.querySelector("svg")).not.toBeNull()
  })

  it("loading mostra spinner, marca aria-busy e bloqueia clique", async () => {
    const onClick = vi.fn()
    render(
      <Button loading onClick={onClick}>
        Salvando…
      </Button>
    )
    const btn = screen.getByRole("button")
    expect(btn).toHaveAttribute("aria-busy", "true")
    expect(btn).toBeDisabled()
    expect(btn.querySelector("[data-slot=spinner]")).not.toBeNull()
    await userEvent.click(btn)
    expect(onClick).not.toHaveBeenCalled()
  })
})

describe("Badge / FilterChip", () => {
  it("onRemove gera botão com aria-label", async () => {
    const onRemove = vi.fn()
    render(<Badge onRemove={onRemove}>Estado: PA</Badge>)
    await userEvent.click(screen.getByRole("button", { name: "Remover Estado: PA" }))
    expect(onRemove).toHaveBeenCalled()
  })

  it("FilterChip expõe aria-pressed", async () => {
    function Demo() {
      const [on, setOn] = React.useState(false)
      return (
        <FilterChip pressed={on} onPressedChange={setOn}>
          Em uso
        </FilterChip>
      )
    }
    render(<Demo />)
    const chip = screen.getByRole("button", { name: "Em uso" })
    expect(chip).toHaveAttribute("aria-pressed", "false")
    await userEvent.click(chip)
    expect(chip).toHaveAttribute("aria-pressed", "true")
  })
})

describe("Field", () => {
  it("associa rótulo, erro e aria-invalid ao controle", () => {
    render(
      <Field label="Latitude" required error="Use um valor entre -90 e 90.">
        <Input mono defaultValue="-93" />
      </Field>
    )
    const input = screen.getByLabelText(/latitude/i)
    expect(input).toHaveAttribute("aria-invalid", "true")
    expect(input).toHaveAccessibleDescription("Use um valor entre -90 e 90.")
    expect(input).toBeRequired()
  })

  it("mostra a descrição quando não há erro", () => {
    render(
      <Field label="Apelido" description="Vazio, com placeholder">
        <Input placeholder="Ex.: Pimental" />
      </Field>
    )
    expect(screen.getByLabelText("Apelido")).toHaveAccessibleDescription("Vazio, com placeholder")
    expect(screen.getByLabelText("Apelido")).not.toHaveAttribute("aria-invalid")
  })
})

describe("Checkbox / Switch / Segmented", () => {
  it("Checkbox aceita indeterminate", () => {
    render(<Checkbox aria-label="Todas" checked="indeterminate" />)
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "mixed")
  })

  it("Switch alterna com teclado", async () => {
    render(<Switch aria-label="Alertas por e-mail" />)
    const sw = screen.getByRole("switch")
    sw.focus()
    await userEvent.keyboard(" ")
    expect(sw).toHaveAttribute("aria-checked", "true")
  })

  it("Segmented não deixa desmarcar a opção ativa", async () => {
    render(
      <Segmented defaultValue="UHE" aria-label="Tipo">
        <SegmentedItem value="UHE">UHE</SegmentedItem>
        <SegmentedItem value="PCH">PCH</SegmentedItem>
      </Segmented>
    )
    const uhe = screen.getByRole("radio", { name: "UHE" })
    await userEvent.click(uhe)
    expect(uhe).toHaveAttribute("aria-checked", "true")
    await userEvent.click(screen.getByRole("radio", { name: "PCH" }))
    expect(screen.getByRole("radio", { name: "PCH" })).toHaveAttribute("aria-checked", "true")
  })
})

describe("SaveBar", () => {
  it("some com 0 alterações", () => {
    const { container } = render(<SaveBar count={0} onSave={() => {}} onDiscard={() => {}} />)
    expect(container).toBeEmptyDOMElement()
  })

  it("pluraliza o texto", () => {
    const { rerender } = render(<SaveBar count={1} onSave={() => {}} onDiscard={() => {}} />)
    expect(screen.getByRole("status")).toHaveTextContent("1 alteração não salva")
    rerender(<SaveBar count={3} onSave={() => {}} onDiscard={() => {}} />)
    expect(screen.getByRole("status")).toHaveTextContent("3 alterações não salvas")
  })
})

describe("Alert / Banner / Avatar / Card", () => {
  it.each(["info", "success", "warning"] as const)("Alert %s usa role=status", (variant) => {
    render(<Alert variant={variant} title="Título">Descrição</Alert>)
    expect(screen.getByRole("status")).toHaveTextContent("Título")
  })

  it("Alert destructive usa role=alert", () => {
    render(<Alert variant="destructive" title="Não foi possível salvar" />)
    expect(screen.getByRole("alert")).toBeInTheDocument()
  })

  it("Banner tem ação", async () => {
    const onAction = vi.fn()
    render(
      <Banner actionLabel="Ver plano" onAction={onAction}>
        PAE acionado
      </Banner>
    )
    await userEvent.click(screen.getByRole("button", { name: "Ver plano" }))
    expect(onAction).toHaveBeenCalled()
  })

  it("Avatar anuncia nome e status", () => {
    render(
      <Avatar name="developer" status="online">
        D
      </Avatar>
    )
    expect(screen.getByRole("img", { name: "developer, online" })).toBeInTheDocument()
  })

  it("StatTile e ListItem renderizam", () => {
    render(
      <>
        <StatTile label="CAV" value="Vigente em uso" status="success" />
        <ListItem highlight icon={<span />} title="CAV vigente" description="Em uso" />
      </>
    )
    expect(screen.getByText("Vigente em uso")).toBeInTheDocument()
    expect(screen.getByText("CAV vigente").closest("[data-slot=list-item]")).toHaveAttribute("data-highlight", "true")
  })
})

describe("Tabs / Accordion (teclado)", () => {
  it("Tabs navega com setas", async () => {
    render(
      <Tabs defaultValue="a">
        <TabsList aria-label="Seções">
          <TabsTrigger value="a">Geral</TabsTrigger>
          <TabsTrigger value="b">FTP</TabsTrigger>
        </TabsList>
        <TabsContent value="a">A</TabsContent>
        <TabsContent value="b">B</TabsContent>
      </Tabs>
    )
    await userEvent.tab()
    expect(screen.getByRole("tab", { name: "Geral" })).toHaveFocus()
    await userEvent.keyboard("{ArrowRight}")
    expect(screen.getByRole("tab", { name: "FTP" })).toHaveAttribute("aria-selected", "true")
    expect(screen.getByRole("tabpanel")).toHaveTextContent("B")
  })

  it("Accordion permite vários abertos", async () => {
    render(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger>Identificação</AccordionTrigger>
          <AccordionContent>Um</AccordionContent>
        </AccordionItem>
        <AccordionItem value="2">
          <AccordionTrigger>Localização</AccordionTrigger>
          <AccordionContent>Dois</AccordionContent>
        </AccordionItem>
      </Accordion>
    )
    await userEvent.click(screen.getByRole("button", { name: "Identificação" }))
    screen.getByRole("button", { name: "Localização" }).focus()
    await userEvent.keyboard("{Enter}")
    expect(screen.getByRole("button", { name: "Identificação" })).toHaveAttribute("aria-expanded", "true")
    expect(screen.getByRole("button", { name: "Localização" })).toHaveAttribute("aria-expanded", "true")
  })
})
