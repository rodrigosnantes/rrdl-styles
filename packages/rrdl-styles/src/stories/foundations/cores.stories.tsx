import type { Meta, StoryObj } from "@storybook/react-vite"

import { CoresPage } from "./shared"

const meta: Meta = { title: "Foundations/Cores", tags: ["!autodocs"] }
export default meta

export const Default: StoryObj = { name: "Cores", render: () => <CoresPage /> }
