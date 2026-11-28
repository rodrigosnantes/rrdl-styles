import { Moon, Monitor, Sun } from "lucide-react"
import { Segmented, SegmentedItem, useTheme, type Theme } from "rrdl-styles"

export default function Example() {
  const { theme, setTheme } = useTheme()
  return (
    <Segmented aria-label="Tema" value={theme} onValueChange={(t) => setTheme(t as Theme)}>
      <SegmentedItem value="light" className="gap-1.5">
        <Sun size={15} aria-hidden="true" /> Claro
      </SegmentedItem>
      <SegmentedItem value="dark" className="gap-1.5">
        <Moon size={15} aria-hidden="true" /> Escuro
      </SegmentedItem>
      <SegmentedItem value="system" className="gap-1.5">
        <Monitor size={15} aria-hidden="true" /> Sistema
      </SegmentedItem>
    </Segmented>
  )
}
