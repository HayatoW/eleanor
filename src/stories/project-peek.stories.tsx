import type { Meta, StoryObj } from "@storybook/react-vite";

import { projects } from "../features/projects/data";
import { ProjectPeek } from "../features/projects/project-peek";

const meta = {
  title: "Patterns/Side peek",
  component: ProjectPeek,
  args: { project: projects[0], defaultOpen: false },
  argTypes: { children: { control: false }, project: { control: false } },
  parameters: {
    docs: {
      description: {
        component:
          "Drawer の標準モーダルを利用したサイドピーク。ボタンで開く・Esc または背景で閉じる・Tab で内部を移動する・閉じたら起点へ戻る操作を確認できます。幅 480px 未満では全幅になります。",
      },
    },
  },
} satisfies Meta<typeof ProjectPeek>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Open: Story = {
  args: { defaultOpen: true },
  // Confine the initially open modal to an iframe instead of blocking all Docs.
  parameters: { docs: { story: { inline: false, iframeHeight: 640 } } },
};
export const Completed: Story = { args: { project: projects[3] } };
