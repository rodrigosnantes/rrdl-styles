import { Skeleton } from "rrdl-styles"

export default function Example() {
  return (
    <div role="status" aria-busy="true" aria-label="Carregando perfil" className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-3 w-48" />
        </div>
      </div>
      <Skeleton className="h-11 w-full rounded-lg" />
      <Skeleton className="h-[120px] w-full rounded-xl" />
    </div>
  )
}
