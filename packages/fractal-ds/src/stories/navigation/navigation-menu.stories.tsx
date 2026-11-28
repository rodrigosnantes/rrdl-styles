import type { Meta, StoryObj } from "@storybook/react-vite"
import { Activity, FileText, Gauge, Mountain, Waves } from "lucide-react"

import {
  NavigationMenu,
  NavigationMenuCardLink,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Group, Panel, Spec } from "../doc"

const meta: Meta<typeof NavigationMenu> = {
  title: "Navigation/Navigation Menu",
  component: NavigationMenu,
}
export default meta

function ModulesNav() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Módulos</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="m-0 grid w-[520px] max-w-[calc(100vw-48px)] list-none grid-cols-2 gap-1 p-0 max-sm:grid-cols-1">
              <li>
                <NavigationMenuCardLink href="#" active icon={<Waves strokeWidth={1.75} />} title="RESOP" description="Operação de reservatório e setup das usinas." />
              </li>
              <li>
                <NavigationMenuCardLink href="#" icon={<Mountain strokeWidth={1.75} />} title="DAMS" description="[Descrição do módulo]" />
              </li>
              <li>
                <NavigationMenuCardLink href="#" icon={<Activity strokeWidth={1.75} />} title="SPEHC" description="[Descrição do módulo]" />
              </li>
              <li>
                <NavigationMenuCardLink href="#" icon={<Gauge strokeWidth={1.75} />} title="Ferramentas" description="[Descrição do módulo]" />
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Documentação</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="m-0 flex w-[280px] list-none flex-col gap-0.5 p-0">
              <li>
                <NavigationMenuLink href="#">Guia de CAV</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">Plano de Ação de Emergência</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">
                  <span className="inline-flex items-center gap-2">
                    <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
                    Notas da versão
                  </span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle}>
            Suporte
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export const MenuDeNavegacao: StoryObj = {
  name: "Navigation Menu",
  render: () => (
    <Panel className="min-h-[360px]">
      <Group label="Passe o mouse ou use Tab + Enter / setas">
        <ModulesNav />
      </Group>
      <Spec>gatilhos h-10 iguais ao Button ghost · painel com visual do Popover · link ativo em brand-tint</Spec>
    </Panel>
  ),
}
