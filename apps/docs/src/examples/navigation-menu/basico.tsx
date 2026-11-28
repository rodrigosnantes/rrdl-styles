import { BarChart3, BookOpen, Boxes, Plug } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuCardLink,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "rrdl-styles"

export default function Example() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Produto</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="m-0 grid w-[500px] max-w-[calc(100vw-48px)] list-none grid-cols-2 gap-1 p-0 max-sm:grid-cols-1">
              <li>
                <NavigationMenuCardLink href="#" active icon={<BarChart3 strokeWidth={1.75} />} title="Relatórios" description="Painéis e exportação." />
              </li>
              <li>
                <NavigationMenuCardLink href="#" icon={<Plug strokeWidth={1.75} />} title="Integrações" description="Conecte seus serviços." />
              </li>
              <li>
                <NavigationMenuCardLink href="#" icon={<Boxes strokeWidth={1.75} />} title="Componentes" description="Blocos reutilizáveis." />
              </li>
              <li>
                <NavigationMenuCardLink href="#" icon={<BookOpen strokeWidth={1.75} />} title="Guias" description="Passo a passo." />
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle}>
            Preços
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
