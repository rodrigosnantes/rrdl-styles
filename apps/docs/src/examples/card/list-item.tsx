import { Download, FileText, FileClock } from "lucide-react"
import { IconButton, ListItem } from "rrdl-styles"

export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2.5">
      <ListItem
        highlight
        icon={<FileText strokeWidth={1.75} />}
        title="Contrato atual"
        description="Em vigor"
        actions={
          <IconButton label="Baixar contrato atual">
            <Download size={18} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
        }
      />
      <ListItem
        icon={<FileClock strokeWidth={1.75} />}
        title="Contrato anterior"
        description="Válido até 31/12/2025"
        actions={
          <IconButton label="Baixar contrato anterior">
            <Download size={18} strokeWidth={1.75} aria-hidden="true" />
          </IconButton>
        }
      />
    </div>
  )
}
