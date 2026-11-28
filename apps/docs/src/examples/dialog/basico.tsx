import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  Input,
  toast,
} from "rrdl-styles"

export default function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Convidar pessoa</Button>
      </DialogTrigger>
      <DialogContent>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            toast.success("Convite enviado")
          }}
        >
          <DialogHeader closeButton>
            <DialogTitle>Convidar para o projeto</DialogTitle>
            <DialogDescription>A pessoa recebe um e-mail com o link de acesso.</DialogDescription>
          </DialogHeader>
          <Field label="E-mail" required>
            <Input type="email" placeholder="nome@empresa.com" />
          </Field>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="secondary">Cancelar</Button>
            </DialogClose>
            <Button type="submit">Enviar convite</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
