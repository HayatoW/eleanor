import {
  Badge,
  Box,
  Button,
  Card,
  Flex,
  Heading,
  HStack,
  Icon,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCheck, FolderKanban, Layers, Timer } from "lucide-react";

import { PageHeading } from "../components/page-heading";
import { ProjectList } from "../features/projects/project-list";
import { projects } from "../features/projects/data";

export const Route = createFileRoute("/")({
  component: Home,
});

const metrics = [
  {
    label: "すべてのプロジェクト",
    value: projects.length,
    note: "ワークスペース全体",
    icon: FolderKanban,
  },
  {
    label: "進行中",
    value: projects.filter((p) => p.status === "進行中").length,
    note: "着実に、ひとつずつ",
    icon: Timer,
  },
  {
    label: "完了",
    value: projects.filter((p) => p.status === "完了").length,
    note: "次の取り組みへの土台",
    icon: CheckCheck,
  },
];

// https://chakra-ui.com/docs/components/card
// https://chakra-ui.com/docs/styling/responsive-design
function Home() {
  return (
    <Stack gap="section">
      <Flex justify="space-between" align="start" gap="group" flexWrap="wrap">
        <PageHeading
          eyebrow="WORKSPACE OVERVIEW"
          title="心地よい、作業のかたち。"
          description="必要なものを、必要な場所へ。Chakra UI v3 でつくる、小さなワークスペース。"
        />
        <Button asChild variant="outline" size="sm">
          <Link to="/about">
            実装ガイド
            <Icon as={ArrowRight} size="sm" />
          </Link>
        </Button>
      </Flex>
      <SimpleGrid columns={{ base: 1, sm: 3 }} gap="group">
        {metrics.map(({ label, value, note, icon }) => (
          <Card.Root key={label} variant="outline">
            <Card.Body p="card" gap="group">
              <HStack justify="space-between">
                <Text fontSize="sm" color="fg.muted">
                  {label}
                </Text>
                <Icon as={icon} size="md" color="fg.muted" />
              </HStack>
              <Heading size="3xl" fontWeight="medium">
                {value}
                <Text as="span" fontSize="sm" color="fg.muted" ms="inline">
                  件
                </Text>
              </Heading>
              <Text fontSize="xs" color="fg.muted">
                {note}
              </Text>
            </Card.Body>
          </Card.Root>
        ))}
      </SimpleGrid>
      <ProjectList />
      <Card.Root variant="subtle">
        <Card.Body p="card">
          <Flex gap="group" align="start" direction={{ base: "column", md: "row" }}>
            <Flex
              boxSize="10"
              rounded="lg"
              bg="brand.subtle"
              align="center"
              justify="center"
              flexShrink="0"
            >
              <Icon as={Layers} color="brand.fg" size="md" />
            </Flex>
            <Box flex="1">
              <HStack gap="inline" mb="inline">
                <Heading size="sm">同じルールが、すべての画面に。</Heading>
                <Badge>Tokens</Badge>
              </HStack>
              <Text fontSize="sm" color="fg.muted" lineHeight="tall">
                色も余白も、ひとつのテーマから。アプリケーションと Storybook
                で共通のデザイントークンを使っています。
              </Text>
            </Box>
            <Button asChild variant="ghost" size="sm">
              <Link to="/tokens">
                トークンを見る
                <Icon as={ArrowRight} size="sm" />
              </Link>
            </Button>
          </Flex>
        </Card.Body>
      </Card.Root>
    </Stack>
  );
}
