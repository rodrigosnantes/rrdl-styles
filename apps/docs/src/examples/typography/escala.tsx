import { Text } from "rrdl-styles"

export default function Example() {
  return (
    <div className="flex w-full flex-col gap-3">
      <Text variant="display">Display</Text>
      <Text variant="h1">Título 1</Text>
      <Text variant="h2">Título 2</Text>
      <Text variant="h3">Título 3</Text>
      <Text>Corpo — texto padrão da interface.</Text>
      <Text variant="small">Pequeno — descrições e ajuda.</Text>
      <Text variant="overline">Overline</Text>
      <Text variant="mono">const versao = "2.4.1"</Text>
    </div>
  )
}
