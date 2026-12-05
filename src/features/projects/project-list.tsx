import { useState } from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Flex,
  Heading,
  HStack,
  Icon,
  Input,
  InputGroup,
  NativeSelect,
  Stack,
  Table,
  Text,
} from "@chakra-ui/react";
import { ArrowUpRight, FolderOpen, Search } from "lucide-react";

import { projects } from "./data";
import { ProjectPeek } from "./project-peek";

// https://chakra-ui.com/docs/components/table
// https://chakra-ui.com/docs/components/avatar
export function ProjectList() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const visibleProjects = projects.filter(
    (project) => project.name.includes(query.trim()) && (!status || project.status === status),
  );

  return (
    <Card.Root variant="outline" composition="projectList">
      <Card.Header gap="group">
        <Flex
          justify="space-between"
          align={{ base: "start", sm: "center" }}
          gap="group"
          direction={{ base: "column", sm: "row" }}
        >
          <HStack gap="inline">
            <Heading size="md">プロジェクト</Heading>
            <Badge variant="subtle" tone="neutral">
              {visibleProjects.length}
            </Badge>
          </HStack>
          <Badge variant="outline" tone="neutral">
            サンプルデータ
          </Badge>
        </Flex>
        <Flex gap="inline" direction={{ base: "column", sm: "row" }}>
          <InputGroup startElement={<Icon as={Search} size="sm" />} flex="1" maxW={{ sm: "sm" }}>
            <Input
              aria-label="プロジェクトを検索"
              placeholder="プロジェクトを検索…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              size="sm"
            />
          </InputGroup>
          <NativeSelect.Root size="sm" w={{ base: "full", sm: "auto" }}>
            <NativeSelect.Field
              aria-label="ステータスで絞り込む"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="">すべてのステータス</option>
              <option>進行中</option>
              <option>レビュー待ち</option>
              <option>完了</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Flex>
      </Card.Header>
      <Card.Body>
        {visibleProjects.length > 0 ? (
          <Table.ScrollArea>
            <Table.Root size="md" appearance="projects">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader ps="card">プロジェクト名</Table.ColumnHeader>
                  <Table.ColumnHeader>ステータス</Table.ColumnHeader>
                  <Table.ColumnHeader hideBelow="lg">担当者</Table.ColumnHeader>
                  <Table.ColumnHeader hideBelow="md" pe="card" textAlign="end">
                    更新日
                  </Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {visibleProjects.map((project) => (
                  <Table.Row key={project.id}>
                    <Table.Cell ps="card" py="group">
                      <ProjectPeek project={project}>
                        <Button variant="projectLink">
                          <Stack gap="1" align="start">
                            <Text textStyle="uiLabel">{project.name}</Text>
                            <Text textStyle="category" layerStyle="mutedText">
                              {project.category}
                            </Text>
                          </Stack>
                          <Icon as={ArrowUpRight} size="sm" />
                        </Button>
                      </ProjectPeek>
                    </Table.Cell>
                    <Table.Cell>
                      <Badge status={project.status}>{project.status}</Badge>
                    </Table.Cell>
                    <Table.Cell hideBelow="lg">
                      <HStack gap="inline">
                        <Avatar.Root size="2xs" tone="neutral">
                          <Avatar.Fallback name={project.owner}>{project.initials}</Avatar.Fallback>
                        </Avatar.Root>
                        <Text textStyle="small">{project.owner}</Text>
                      </HStack>
                    </Table.Cell>
                    <Table.Cell
                      hideBelow="md"
                      textAlign="end"
                      pe="card"
                      layerStyle="mutedText"
                      textStyle="small"
                    >
                      <time dateTime={project.date}>{project.updated}</time>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.ScrollArea>
        ) : (
          <EmptyState.Root py="section">
            <EmptyState.Content>
              <EmptyState.Indicator>
                <FolderOpen />
              </EmptyState.Indicator>
              <EmptyState.Title>該当するプロジェクトはありません</EmptyState.Title>
              <EmptyState.Description>
                検索語やステータスを変更してお試しください。
              </EmptyState.Description>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setStatus("");
                }}
              >
                条件をリセット
              </Button>
            </EmptyState.Content>
          </EmptyState.Root>
        )}
      </Card.Body>
      <Card.Footer>
        <Text textStyle="caption" layerStyle="mutedText">
          プロジェクト名を選ぶと、サイドピークで詳細を確認できます。
        </Text>
      </Card.Footer>
    </Card.Root>
  );
}
