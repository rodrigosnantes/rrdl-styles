import * as React from "react"

/**
 * Compatibilidade com React 18.
 *
 * Os componentes são escritos no estilo do React 19: `ref` é uma prop comum,
 * espalhada no elemento junto com o resto (`{...props}`). No React 18 o `ref`
 * não chega a um componente de função — o React o retira das props — e tudo
 * que depende dele quebra em silêncio: foco devolvido ao gatilho de um Dialog,
 * posicionamento de Popover/Tooltip/Menu sobre um `<Button asChild>` etc.
 *
 * `withRef` embrulha o componente em `forwardRef` e devolve o `ref` para dentro
 * das props, então o mesmo código funciona nas duas versões. O tipo público
 * continua o do componente original.
 */
export function withRef<C extends (props: never) => React.ReactNode>(render: C, displayName: string): C {
  const call = render as unknown as (props: object) => React.ReactNode
  const Wrapped = React.forwardRef<unknown, object>(function WithRef(props, ref) {
    return call(ref == null ? props : { ...props, ref }) as React.ReactElement | null
  })
  Wrapped.displayName = displayName
  return Wrapped as unknown as C
}
