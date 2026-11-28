import { Copy, FileText, Pencil, Trash2 } from "lucide-react"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
  ListItem,
} from "rrdl-styles"

export default function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div
          tabIndex={0}
          aria-label="relatorio-marco.pdf. Abra as ações com o botão direito ou Shift+F10."
          className="w-full max-w-sm rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
        >
          <ListItem icon={<FileText strokeWidth={1.75} />} title="relatorio-marco.pdf" description="Clique com o botão direito" />
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Pencil aria-hidden="true" /> Renomear
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Copy aria-hidden="true" /> Copiar link
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <Trash2 aria-hidden="true" /> Excluir
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
