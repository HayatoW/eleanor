import { Icon, Card, Code, Heading, Link, Stack, Text } from "@chakra-ui/react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { PageHeading } from "../components/page-heading";

// https://chakra-ui.com/docs/components/card
// https://chakra-ui.com/docs/components/link
const principles = [
  {
    title: "標準を土台に、小さく足す",
    description:
      "createSystem(defaultConfig, config) で標準のコンポーネントとスケールを継承します。独自の UI ラッパーは増やさず、Chakra の部品を直接組み合わせます。",
    source: "src/theme/system.ts",
    href: "https://chakra-ui.com/docs/theming/overview",
  },
  {
    title: "値ではなく、役割を共有する",
    description:
      "余白には inline / group / card / section を使い、ページ余白は gutterCompact / gutter をレスポンシブに切り替えます。色は semantic token を使い、カラーモードに追従させます。",
    source: "src/theme/system.ts",
    href: "https://chakra-ui.com/docs/theming/semantic-tokens",
  },
  {
    title: "サイドピークにも、標準の操作を",
    description:
      "Drawer を右側に配置し、モーダルの既定値を保ちます。キーボードのフォーカス制御・Esc・背景クリック・スクロール制御は、Chakra に委ねています。モバイルでは全幅で表示します。",
    source: "src/features/projects/project-peek.tsx",
    href: "https://chakra-ui.com/docs/components/drawer",
  },
  {
    title: "ルーティングと見た目を分ける",
    description:
      "画面遷移は TanStack Router に、見た目は Chakra に任せます。Button の asChild で Link を合成し、リンク本来の挙動と現在地の表示を保ちます。",
    source: "src/components/layout/app-shell.tsx",
    href: "https://chakra-ui.com/docs/components/concepts/composition",
  },
  {
    title: "アプリと Storybook を同じテーマで",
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
        title="特別なことを、しすぎない。"
        description="Chakra UI v3 の公式ドキュメントを起点に、読み解きやすい構成を選んでいます。"
      />
      {principles.map(({ title, description, source, href }, index) => (
        <Card.Root key={title} variant="outline">
          <Card.Body p="card" gap="group">
            <Text fontSize="xs" color="brand.fg" fontWeight="semibold">
              0{index + 1}
            </Text>
            <Heading size="md">{title}</Heading>
            <Text color="fg.muted" fontSize="sm" lineHeight="tall">
              {description}
            </Text>
            <Code alignSelf="start" whiteSpace="normal" wordBreak="break-all">
              {source}
            </Code>
            <Link
              href={href}
              target="_blank"
              rel="noreferrer"
              fontSize="sm"
              color="brand.fg"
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
