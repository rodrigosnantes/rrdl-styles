/// <reference types="vite/client" />

declare module "virtual:rrdl-props" {
  const docs: Record<
    string,
    {
      description: string
      props: { name: string; type: string; required: boolean; defaultValue?: string; description: string }[]
    }
  >
  export default docs
}

declare module "virtual:rrdl-headings" {
  const headings: Record<string, { title: string; id: string; depth: number }[]>
  export default headings
}
