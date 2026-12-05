import { Button, Heading, Stack, Text } from "@chakra-ui/react";
import { Link, Outlet, createRootRoute } from "@tanstack/react-router";

import { AppShell } from "../components/layout/app-shell";

export const Route = createRootRoute({
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
  notFoundComponent: NotFound,
});

// https://chakra-ui.com/docs/components/concepts/composition
function NotFound() {
  return (
    <Stack align="start" gap="group">
      <Heading as="h1">ページが見つかりません</Heading>
      <Text layerStyle="mutedText">URL をご確認いただくか、概要へお戻りください。</Text>
      <Button asChild variant="outline">
        <Link to="/">概要へ戻る</Link>
      </Button>
    </Stack>
  );
}
