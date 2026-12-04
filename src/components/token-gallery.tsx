import { Box, Card, Code, Heading, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";

import { system } from "../theme/system";

const spacingRoles = [
  { name: "inline", usage: "アイコンとラベル" },
  { name: "group", usage: "関連する要素のまとまり" },
  { name: "card", usage: "カード・Drawer の内側" },
  { name: "section", usage: "ページ内のセクション間" },
  { name: "gutterCompact", usage: "モバイルのページ余白" },
  { name: "gutter", usage: "デスクトップのページ余白" },
] as const;

const colors = [
  { name: "canvas", usage: "アプリ全体の背景" },
  { name: "bg", usage: "カードとヘッダー" },
  { name: "bg.subtle", usage: "控えめな背景" },
  { name: "brand.solid", usage: "主要なアクション" },
  { name: "brand.subtle", usage: "選択中の背景" },
  { name: "border", usage: "境界線" },
] as const;

function spacingValue(name: string) {
  const reference = system.tokens.getByName(`spacing.${name}`)?.originalValue;
  return typeof reference === "string" && reference.startsWith("{")
    ? system.token(reference.slice(1, -1))
    : reference;
}

export function TokenGallery() {
  return (
    <Stack gap="section">
      <Card.Root variant="outline">
        <Card.Header p="card" pb="0">
          <Heading size="md">余白のトークン</Heading>
          <Text fontSize="sm" color="fg.muted">
            Chakra UI の標準スケールに、用途別の名前を付けています。
          </Text>
        </Card.Header>
        <Card.Body p="card" gap="group">
          {/* Resolve the real system tokens, not a second set of swatch values.
            https://chakra-ui.com/docs/theming/overview#token */}
          {spacingRoles.map(({ name, usage }) => (
            <SimpleGrid
              key={name}
              columns={{ base: 1, sm: 3 }}
              gap="inline"
              alignItems="center"
              py="inline"
              borderBottomWidth="1px"
              _last={{ borderBottomWidth: "0" }}
            >
              <Box>
                <Code>{name}</Code>
                <Text fontSize="xs" mt="1" color="fg.muted">
                  {usage}
                </Text>
              </Box>
              <HStack gap="inline">
                <Box w={system.token.var(`spacing.${name}`)} h="4" bg="brand.solid" rounded="sm" />
                <Text fontSize="xs" color="fg.muted">
                  {spacingValue(name)}
                </Text>
              </HStack>
              <Code size="sm" variant="subtle">{`gap="${name}"`}</Code>
            </SimpleGrid>
          ))}
        </Card.Body>
      </Card.Root>
      <Card.Root variant="outline">
        <Card.Header p="card" pb="0">
          <Heading size="md">色のトークン</Heading>
          <Text fontSize="sm" color="fg.muted">
            背景・文字・境界線の色は semantic token
            で指定し、ライト／ダークの切り替えに対応させています。
          </Text>
        </Card.Header>
        <Card.Body p="card">
          <SimpleGrid columns={{ base: 2, md: 3 }} gap="group">
            {colors.map(({ name, usage }) => (
              <Stack key={name} gap="inline">
                <Box h="20" bg={name} borderWidth="1px" rounded="lg" />
                <Code alignSelf="start">{name}</Code>
                <Text fontSize="xs" color="fg.muted">
                  {usage}
                </Text>
              </Stack>
            ))}
          </SimpleGrid>
        </Card.Body>
      </Card.Root>
      <Card.Root variant="outline">
        <Card.Body p="card" gap="group">
          <Heading size="md">余白の指定例</Heading>
          <Box
            borderWidth="1px"
            borderStyle="dashed"
            borderColor="brand.emphasized"
            rounded="lg"
            p="card"
            bg="brand.subtle"
          >
            <Stack gap="group">
              <Heading size="sm">カードの内側の余白</Heading>
              <Text fontSize="sm" color="fg.muted">
                カードの内側には card、要素の間には group、アイコンとラベルの間には inline
                を指定しています。
              </Text>
              <HStack gap="inline" flexWrap="wrap">
                <Code>p="card"</Code>
                <Code>gap="group"</Code>
                <Code>gap="inline"</Code>
              </HStack>
            </Stack>
          </Box>
        </Card.Body>
      </Card.Root>
    </Stack>
  );
}
