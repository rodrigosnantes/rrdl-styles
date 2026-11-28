import { BarChart3, FolderKanban, Settings, Users } from "lucide-react"
import { AppShell, Card, CardDescription, CardTitle, type NavModule } from "rrdl-styles"

const modulos: NavModule[] = [
  {
    id: "projetos",
    label: "Projetos",
    icon: FolderKanban,
    items: [
      { id: "todos", label: "Todos os projetos" },
      { id: "atlas", label: "Atlas" },
    ],
  },
  { id: "relatorios", label: "Relatórios", icon: BarChart3, items: [{ id: "uso", label: "Uso" }] },
  { id: "time", label: "Time", icon: Users, items: [{ id: "membros", label: "Membros" }] },
  { id: "config", label: "Configurações", icon: Settings, items: [{ id: "geral", label: "Geral" }] },
]

export default function Example() {
  return (
    // Em um app real, o AppShell ocupa a tela toda; aqui ele está numa moldura de 560px.
    <div className="h-[560px] w-full overflow-hidden rounded-xl border border-border [&_[data-slot=sidebar-wrapper]]:!h-full [&_[data-slot=sidebar-wrapper]]:!min-h-0 [&_[data-slot=sidebar]]:!h-full">
      <AppShell
        sidebar={{ brandName: "ATLAS", modules: modulos, activeItemId: "atlas", user: { name: "Marina Costa", subtitle: "Admin", initials: "MC" } }}
        topbar={{ breadcrumb: ["Projetos", "Atlas"], searchPlaceholder: "Buscar projetos…" }}
        contentClassName="pb-8"
      >
        <Card>
          <CardTitle>Atlas</CardTitle>
          <CardDescription>Conteúdo da página.</CardDescription>
        </Card>
      </AppShell>
    </div>
  )
}
