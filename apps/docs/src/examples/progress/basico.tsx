import { Progress } from "rrdl-styles"

export default function Example() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Progress label="Enviando arquivos" value={64} showValue description="16 de 25 arquivos" />
      <Progress label="Armazenamento" value={92} showValue variant="warning" description="9,2 GB de 10 GB" />
      <Progress label="Processando vídeo" description="Isso pode levar alguns minutos." />
    </div>
  )
}
