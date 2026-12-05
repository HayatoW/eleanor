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
    note: "進行中のプロジェクト数",
    icon: Timer,
  },
  {
    label: "完了",
    value: projects.filter((p) => p.status === "完了").length,
    note: "完了したプロジェクト数",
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
          title="プロジェクトの概要"
          description="Chakra UI v3 と TanStack Router を使用した、プロジェクト管理画面のサンプルです。"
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
            <Card.Body gap="group">
              <HStack justify="space-between">
                <Text textStyle="small" layerStyle="mutedText">
                  {label}
                </Text>
                <Icon as={icon} size="md" layerStyle="mutedText" />
              </HStack>
              <Heading size="3xl" textStyle="metric">
                {value}
                <Text as="span" textStyle="small" layerStyle="mutedText" ms="inline">
                  件
                </Text>
              </Heading>
              <Text textStyle="caption" layerStyle="mutedText">
                {note}
              </Text>
            </Card.Body>
          </Card.Root>
        ))}
      </SimpleGrid>
      <ProjectList />
      <Card.Root variant="subtle">
        <Card.Body>
          <Flex gap="group" align="start" direction={{ base: "column", md: "row" }}>
            <Flex
              boxSize="10"
              layerStyle="brandTile"
              align="center"
              justify="center"
              flexShrink="0"
            >
              <Icon as={Layers} size="md" />
            </Flex>
            <Box flex="1">
              <HStack gap="inline" mb="inline">
                <Heading size="sm">共通のデザイントークン</Heading>
                <Badge>Tokens</Badge>
              </HStack>
              <Text textStyle="body" layerStyle="mutedText">
                アプリケーションと Storybook で、色と余白のデザイントークンを共有しています。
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
