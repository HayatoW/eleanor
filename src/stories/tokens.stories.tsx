import type { Meta, StoryObj } from "@storybook/react-vite";

import { TokenGallery } from "../components/token-gallery";

const meta = {
  title: "Foundations/Design tokens",
  component: TokenGallery,
  parameters: {
    docs: {
      description: {
        component:
          "アプリと共通の system.ts に定義されたデザイントークンを表示します。ツールバーでライト／ダークを切り替えられます。",
      },
    },
  },
} satisfies Meta<typeof TokenGallery>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
