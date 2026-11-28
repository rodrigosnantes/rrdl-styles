import type { Meta, StoryObj } from "@storybook/react-vite"

import { RaiosEEspacamentoPage } from "./shared"

const meta: Meta = { title: "Foundations/Raios, espaçamento e sombras", tags: ["!autodocs"] }
export default meta

export const Default: StoryObj = { name: "Raios, espaçamento e sombras", render: () => <RaiosEEspacamentoPage /> }
