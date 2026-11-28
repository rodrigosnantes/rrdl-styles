import type { Meta, StoryObj } from "@storybook/react-vite"

import { TipografiaPage } from "./shared"

const meta: Meta = { title: "Foundations/Tipografia" }
export default meta

export const Default: StoryObj = { name: "Tipografia", render: () => <TipografiaPage /> }
