import { Icon, Card, Code, Heading, Link, Stack, Text } from "@chakra-ui/react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageHeading } from "../components/page-heading";

// https://chakra-ui.com/docs/components/card
// https://chakra-ui.com/docs/components/link
const principles = [
  {
    title: "Chakra UI の標準設定を拡張する",
    description:
      "createSystem(defaultConfig, config) で標準のコンポーネントとスケールを継承します。独自の UI ラッパーは増やさず、Chakra の部品を直接組み合わせます。",
    source: "src/theme/system.ts",
    href: "https://chakra-ui.com/docs/theming/overview",
  },
  {
    title: "余白と色をトークンで管理する",
    description:
      "余白には inline / group / card / section を使い、ページ余白は gutterCompact / gutter をレスポンシブに切り替えます。色は semantic token を使い、カラーモードに追従させます。",
    source: "src/theme/system.ts",
    href: "https://chakra-ui.com/docs/theming/semantic-tokens",
  },
  {
    title: "共通の見た目をテーマで定義する",
    description:
      "Button など単一の要素には recipe、Drawer など複数の部位には slot recipe を使います。文字は textStyles、背景や枠線は layerStyles にまとめ、画面側には配置と状態管理を残します。",
    source: "src/theme/slot-recipes.ts",
    href: "https://chakra-ui.com/docs/theming/slot-recipes",
  },
  {
    title: "Chakra UI の Drawer を使用する",
    description:
      "Drawer を右側に配置し、モーダルの既定値を保ちます。キーボードのフォーカス制御・Esc・背景クリック・スクロール制御は、Chakra UI の標準機能を使用しています。モバイルでは全幅で表示します。",
    source: "src/features/projects/project-peek.tsx",
    href: "https://chakra-ui.com/docs/components/drawer",
  },
  {
    title: "ルーティングと UI を分離する",
    description:
      "画面遷移は TanStack Router に、見た目は Chakra に任せます。Button の asChild で Link を合成し、リンク本来の挙動と現在地の表示を保ちます。",
    source: "src/components/layout/app-shell.tsx",
    href: "https://chakra-ui.com/docs/components/concepts/composition",
  },
  {
    title: "アプリと Storybook でテーマを共有する",
    description:
      "Provider とトークンは共通です。Storybook では明暗テーマをツールバーで切り替え、サイドピークや一覧を単独でも確認できます。typegen で独自トークンの型と入力補完を生成します。",
    source: ".storybook/preview.tsx",
    href: "https://chakra-ui.com/docs/get-started/frameworks/storybook",
  },
];

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  return (
    <Stack gap="section">
      <PageHeading
        eyebrow="IMPLEMENTATION GUIDE"
        title="実装ガイド"
        description="Chakra UI v3 の標準コンポーネントと設定方法を使用しています。各項目に関連コードと公式ドキュメントのリンクを掲載しています。"
      />
      {principles.map(({ title, description, source, href }, index) => (
        <Card.Root key={title} variant="outline">
          <Card.Body gap="group">
            <Text textStyle="step" layerStyle="brandText">
              0{index + 1}
            </Text>
            <Heading size="md">{title}</Heading>
            <Text textStyle="body" layerStyle="mutedText">
              {description}
            </Text>
            <Code alignSelf="start" textStyle="sourcePath">
              {source}
            </Code>
            <Link
              href={href}
              target="_blank"
              rel="noreferrer"
              variant="documentation"
              alignSelf="start"
            >
              公式ドキュメント
              <Icon as={ArrowUpRight} size="xs" />
            </Link>
          </Card.Body>
        </Card.Root>
      ))}
    </Stack>
  );
}
