import { CardGrid, StatTile } from "rrdl-styles"

export default function Example() {
  return (
    <CardGrid className="w-full">
      <StatTile label="Uptime (30 dias)" value="99,98%" status="success" />
      <StatTile label="Deploy" value="Aguardando revisão" status="warning" />
      <StatTile label="Build ID" value="b8f2a91c" mono />
    </CardGrid>
  )
}
