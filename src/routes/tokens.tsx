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
        title="一貫性は、小さな約束から。"
        description="src/theme/system.ts が唯一の定義元。標準のスケールに、アプリのための役割を添えています。"
      />
      <TokenGallery />
    </Stack>
  );
}
