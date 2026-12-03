import type { Meta, StoryObj } from "@storybook/react-vite";

import { TokenGallery } from "../components/token-gallery";

const meta = {
  title: "Foundations/Design tokens",
  component: TokenGallery,
  parameters: {
    docs: {
      description: {
        component:
          "アプリと同じ system.ts から値を読む、生きたトークン一覧です。ツールバーの theme で light / dark を切り替えられます。",
      },
    },
  },
} satisfies Meta<typeof TokenGallery>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
