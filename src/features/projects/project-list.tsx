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
    <Card.Root variant="outline" overflow="hidden">
      <Card.Header p="card" gap="group">
        <Flex
          justify="space-between"
          align={{ base: "start", sm: "center" }}
          gap="group"
          direction={{ base: "column", sm: "row" }}
        >
          <HStack gap="inline">
            <Heading size="md">プロジェクト</Heading>
            <Badge variant="subtle" colorPalette="gray">
              {visibleProjects.length}
            </Badge>
          </HStack>
          <Badge variant="outline" colorPalette="gray">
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
      <Card.Body p="0">
        {visibleProjects.length > 0 ? (
          <Table.ScrollArea>
            <Table.Root size="md">
              <Table.Header>
                <Table.Row bg="bg.subtle">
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
                        <Button
                          variant="plain"
                          px="0"
                          h="auto"
                          py="1"
                          textAlign="start"
                          whiteSpace="normal"
                          justifyContent="start"
                          color="fg"
                          _hover={{ color: "brand.fg" }}
                        >
                          <Stack gap="1" align="start">
                            <Text fontWeight="medium">{project.name}</Text>
                            <Text fontWeight="normal" fontSize="xs" color="fg.muted">
                              {project.category}
                            </Text>
                          </Stack>
                          <Icon as={ArrowUpRight} size="sm" />
                        </Button>
                      </ProjectPeek>
                    </Table.Cell>
                    <Table.Cell>
                      <Badge colorPalette={project.colorPalette} whiteSpace="nowrap">
                        {project.status}
                      </Badge>
                    </Table.Cell>
                    <Table.Cell hideBelow="lg">
                      <HStack gap="inline">
                        <Avatar.Root size="2xs" colorPalette="gray">
                          <Avatar.Fallback name={project.owner}>{project.initials}</Avatar.Fallback>
                        </Avatar.Root>
                        <Text fontSize="sm">{project.owner}</Text>
                      </HStack>
                    </Table.Cell>
                    <Table.Cell
                      hideBelow="md"
                      textAlign="end"
                      pe="card"
                      color="fg.muted"
                      fontSize="sm"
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
      <Card.Footer borderTopWidth="1px" px="card" py="group">
        <Text fontSize="xs" color="fg.muted">
          プロジェクト名を選ぶと、サイドピークで詳細を確認できます。
        </Text>
      </Card.Footer>
    </Card.Root>
  );
}
