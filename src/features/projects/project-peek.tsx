import { useState, type ReactElement } from "react";
import {
  Badge,
  Icon,
  Box,
  Button,
  CloseButton,
  DataList,
  Drawer,
  Heading,
  HStack,
  Link,
  Portal,
  Progress,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import { ArrowUpRight, PanelRight } from "lucide-react";

import type { Project } from "./data";

export interface ProjectPeekProps {
  project: Project;
  children?: ReactElement;
  defaultOpen?: boolean;
}

export function ProjectPeek({ project, children, defaultOpen = false }: ProjectPeekProps) {
  const [open, setOpen] = useState(defaultOpen);

  // Keep the accessible modal defaults: focus trap, scroll lock, Escape and focus return.
  // A non-modal peek is deliberately avoided, per Chakra's accessibility guidance.
  // https://chakra-ui.com/docs/components/drawer
  return (
    <Drawer.Root
      placement="end"
      size={{ base: "full", sm: "md" }}
      open={open}
      onOpenChange={(details) => setOpen(details.open)}
    >
      <Drawer.Trigger asChild>
        {children ?? (
          <Button variant="outline">
            <Icon as={PanelRight} size="sm" />
            詳細を開く
          </Button>
        )}
      </Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header p="card" borderBottomWidth="1px">
              <Stack gap="inline" pe="8">
                <Text fontSize="xs" color="fg.muted" fontWeight="medium">
                  プロジェクトの詳細
                </Text>
                <Drawer.Title>{project.name}</Drawer.Title>
                <Drawer.Description>一覧から離れずに、進み具合を確認できます。</Drawer.Description>
              </Stack>
            </Drawer.Header>
            <Drawer.Body p="card">
              <Stack gap="section">
                <Box>
                  <Badge colorPalette={project.colorPalette} mb="group">
                    {project.status}
                  </Badge>
                  <Text color="fg.muted" lineHeight="tall">
                    {project.description}
                  </Text>
                </Box>
                <DataList.Root orientation="horizontal" size="sm">
                  <DataList.Item>
                    <DataList.ItemLabel>担当者</DataList.ItemLabel>
                    <DataList.ItemValue>{project.owner}</DataList.ItemValue>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.ItemLabel>分類</DataList.ItemLabel>
                    <DataList.ItemValue>{project.category}</DataList.ItemValue>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.ItemLabel>最終更新</DataList.ItemLabel>
                    <DataList.ItemValue>
                      <time dateTime={project.date}>{project.updated}</time>
                    </DataList.ItemValue>
                  </DataList.Item>
                </DataList.Root>
                {/* https://chakra-ui.com/docs/components/progress */}
                <Progress.Root value={project.progress} size="sm">
                  <HStack justify="space-between" mb="inline">
                    <Progress.Label>進捗</Progress.Label>
                    <Progress.ValueText />
                  </HStack>
                  <Progress.Track rounded="full">
                    <Progress.Range />
                  </Progress.Track>
                </Progress.Root>
                <Separator />
                <Box p="group" bg="bg.subtle" rounded="lg">
                  <Heading size="sm" mb="inline">
                    このパターンについて
                  </Heading>
                  <Text fontSize="sm" color="fg.muted" lineHeight="tall">
                    Chakra UI の Drawer をそのまま組み合わせたサイドピークです。背景・Esc
                    キー・閉じるボタンで閉じると、開いたボタンへフォーカスが戻ります。
                  </Text>
                </Box>
              </Stack>
            </Drawer.Body>
            <Drawer.Footer
              p="card"
              borderTopWidth="1px"
              justifyContent="space-between"
              flexWrap="wrap"
            >
              <Link
                href="https://chakra-ui.com/docs/components/drawer"
                target="_blank"
                rel="noreferrer"
                fontSize="sm"
                color="brand.fg"
              >
                Drawer のドキュメント <Icon as={ArrowUpRight} size="xs" />
              </Link>
              <Drawer.ActionTrigger asChild>
                <Button variant="outline">閉じる</Button>
              </Drawer.ActionTrigger>
            </Drawer.Footer>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" aria-label="詳細を閉じる" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
}
