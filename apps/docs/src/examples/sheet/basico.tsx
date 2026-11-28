import {
  Button,
  Field,
  Input,
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Textarea,
} from "rrdl-styles"

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">Editar tarefa</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Editar tarefa</SheetTitle>
          <SheetDescription>As mudanças ficam visíveis para todo o time.</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <Field label="Título">
            <Input defaultValue="Revisar contraste do tema escuro" />
          </Field>
          <Field label="Descrição">
            <Textarea defaultValue="Conferir todos os componentes com o axe." />
          </Field>
        </SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </SheetClose>
          <SheetClose asChild>
            <Button>Salvar</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
