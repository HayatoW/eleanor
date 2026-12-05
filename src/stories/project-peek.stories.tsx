import type { Meta, StoryObj } from "@storybook/react-vite";

import { projects } from "../features/projects/data";
import { ProjectPeek } from "../features/projects/project-peek";

const meta = {
  title: "Patterns/Side peek",
  component: ProjectPeek,
  args: { project: projects[0], defaultOpen: false },
  argTypes: { children: { control: false }, project: { control: false } },
  // defaultOpen は初期値なので、Controls で変更したら再マウントして反映します。
  render: (args) => <ProjectPeek key={String(args.defaultOpen)} {...args} />,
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
  // 自動で開く Portal が Docs を覆わないよう、この状態は Canvas だけに表示します。
  // https://storybook.js.org/docs/writing-docs/autodocs
  tags: ["!autodocs"],
};
export const Completed: Story = { args: { project: projects[3] } };
