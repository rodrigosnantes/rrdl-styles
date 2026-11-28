import { Download, MoreVertical, Pencil, Trash2 } from "lucide-react"
import { IconButton } from "rrdl-styles"

export default function Example() {
  return (
    <>
      <IconButton label="Editar" variant="secondary">
        <Pencil size={18} strokeWidth={1.75} aria-hidden="true" />
      </IconButton>
      <IconButton label="Baixar">
        <Download size={18} strokeWidth={1.75} aria-hidden="true" />
      </IconButton>
      <IconButton label="Mais ações" size="icon-sm">
        <MoreVertical size={16} aria-hidden="true" />
      </IconButton>
      <IconButton label="Excluir" variant="destructive-soft" tooltipSide="bottom">
        <Trash2 size={18} strokeWidth={1.75} aria-hidden="true" />
      </IconButton>
    </>
  )
}
