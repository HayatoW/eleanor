import { Stack } from "@chakra-ui/react";
import { createFileRoute } from "@tanstack/react-router";

import { PageHeading } from "../components/page-heading";
import { TokenGallery } from "../components/token-gallery";

export const Route = createFileRoute("/tokens")({ component: Tokens });

function Tokens() {
  return (
    <Stack gap="section">
      <PageHeading
        eyebrow="DESIGN TOKENS"
        title="デザイントークン一覧"
        description="色と余白は src/theme/system.ts で定義しています。Chakra UI の標準スケールに、用途別のトークンを追加しています。"
      />
      <TokenGallery />
    </Stack>
  );
}
