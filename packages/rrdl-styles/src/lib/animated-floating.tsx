import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { RrdlMotion, floatingMotion } from "@/lib/motion"

interface AnimatedFloatingProps extends Record<string, unknown> {
  /** Estado do Root do rrdl (`null` fora dele: comportamento padrão do Radix). */
  open: boolean | null
  Portal?: React.ElementType
  Content: React.ElementType
  className?: string
  /** Variável CSS do Radix com a origem da transformação (lado do gatilho). */
  originVar: string
  /** Sobrescreve a animação padrão (ex.: tooltip mais curto). */
  motionProps?: Record<string, unknown>
  children?: React.ReactNode
}

/**
 * Conteúdo flutuante (Popover, menus, Tooltip, HoverCard) com entrada e saída
 * animadas: escala a partir do gatilho, usando a origem calculada pelo Radix.
 * O posicionamento fica no wrapper do Radix; o motion só anima o conteúdo.
 */
export function AnimatedFloating({
  open,
  Portal = React.Fragment,
  Content,
  className,
  originVar,
  motionProps = floatingMotion,
  children,
  ...contentProps
}: AnimatedFloatingProps) {
  if (open === null) {
    return (
      <Portal>
        <Content className={className} {...contentProps}>
          {children}
        </Content>
      </Portal>
    )
  }
  const portalProps = Portal === React.Fragment ? {} : { forceMount: true }
  return (
    <RrdlMotion>
      <AnimatePresence>
        {open ? (
          <Portal key="floating" {...portalProps}>
            <Content forceMount asChild {...contentProps}>
              <motion.div className={className} style={{ transformOrigin: `var(${originVar})` }} {...motionProps}>
                {children}
              </motion.div>
            </Content>
          </Portal>
        ) : null}
      </AnimatePresence>
    </RrdlMotion>
  )
}
