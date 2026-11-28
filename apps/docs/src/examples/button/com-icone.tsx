import { Download, Plus, Upload } from "lucide-react"
import { Button } from "rrdl-styles"

export default function Example() {
  return (
    <>
      <Button>
        <Plus size={16} strokeWidth={2} aria-hidden="true" />
        Novo projeto
      </Button>
      <Button variant="secondary">
        <Download size={16} strokeWidth={2} aria-hidden="true" />
        Exportar
      </Button>
      <Button variant="dashed" className="w-[240px]">
        <Upload size={16} strokeWidth={2} aria-hidden="true" />
        Enviar arquivo
      </Button>
    </>
  )
}
