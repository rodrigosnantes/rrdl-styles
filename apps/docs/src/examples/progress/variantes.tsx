import { Progress } from "rrdl-styles"

export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Progress aria-label="Primária, 40%" value={40} />
      <Progress aria-label="Sucesso, 100%" value={100} variant="success" />
      <Progress aria-label="Atenção, 85%" value={85} variant="warning" />
      <Progress aria-label="Erro, 25%" value={25} variant="destructive" />
      <Progress aria-label="Pequena, 60%" value={60} size="sm" />
    </div>
  )
}
