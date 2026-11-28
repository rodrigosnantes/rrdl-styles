import { Banner } from "rrdl-styles"

export default function Example() {
  return (
    <Banner className="w-full" actionLabel="Ver status" onAction={() => {}}>
      <strong>Instabilidade em andamento</strong> — alguns relatórios podem demorar a carregar.
    </Banner>
  )
}
