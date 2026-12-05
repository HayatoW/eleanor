import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProjectList } from "../features/projects/project-list";

const meta = {
  title: "Patterns/Project list",
  component: ProjectList,
  parameters: {
    docs: {
      description: {
        component:
          "検索とステータスを組み合わせて絞り込めます。該当なしの場合は EmptyState を表示し、条件をリセットできます。プロジェクト名からサイドピークを開きます。",
      },
    },
  },
} satisfies Meta<typeof ProjectList>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
