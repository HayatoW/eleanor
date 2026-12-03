import { useMemo } from "react";
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { createAppRouter } from "../router";

function Workspace({ initialPath }: { initialPath: "/" | "/tokens" | "/about" }) {
  const router = useMemo(
    () => createAppRouter(createMemoryHistory({ initialEntries: [initialPath] })),
    [initialPath],
  );
  // A new initial route creates a new router; remount its loading lifecycle too.
  return <RouterProvider key={initialPath} router={router} />;
}

const meta = {
  title: "Layout/Workspace",
  component: Workspace,
  // Full application examples belong in Canvas: iframe Docs cannot sync Controls
  // or globals, while inline Docs would share scroll restoration with the page.
  // https://storybook.js.org/docs/writing-docs/autodocs
  tags: ["!autodocs"],
  args: { initialPath: "/" },
  argTypes: { initialPath: { control: "select", options: ["/", "/tokens", "/about"] } },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "SPA と同じルートツリーを memory history で表示します。サイドメニューは下部のボタンで開閉でき、狭い画面ではヘッダーから Drawer を開けます。テーマは Storybook のツールバーで切り替えてください。",
      },
    },
  },
} satisfies Meta<typeof Workspace>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Overview: Story = {};
export const Tokens: Story = { args: { initialPath: "/tokens" } };
export const Guide: Story = { args: { initialPath: "/about" } };
