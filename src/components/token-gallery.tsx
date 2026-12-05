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
        <Card.Header>
          <Heading size="md">余白のトークン</Heading>
          <Text textStyle="sm" layerStyle="mutedText">
            Chakra UI の標準スケールに、用途別の名前を付けています。
          </Text>
        </Card.Header>
        <Card.Body gap="group">
          {/* Resolve the real system tokens, not a second set of swatch values.
            https://chakra-ui.com/docs/theming/overview#token */}
          {spacingRoles.map(({ name, usage }) => (
            <SimpleGrid
              key={name}
              columns={{ base: 1, sm: 3 }}
              gap="inline"
              alignItems="center"
              py="inline"
              layerStyle="dividedRow"
            >
              <Box>
                <Code>{name}</Code>
                <Text textStyle="caption" mt="1" layerStyle="mutedText">
                  {usage}
                </Text>
              </Box>
              <HStack gap="inline">
                <Box w={system.token.var(`spacing.${name}`)} h="4" layerStyle="spacingBar" />
                <Text textStyle="caption" layerStyle="mutedText">
                  {spacingValue(name)}
                </Text>
              </HStack>
              <Code size="sm" variant="subtle">{`gap="${name}"`}</Code>
            </SimpleGrid>
          ))}
        </Card.Body>
      </Card.Root>
      <Card.Root variant="outline">
        <Card.Header>
          <Heading size="md">色のトークン</Heading>
          <Text textStyle="sm" layerStyle="mutedText">
            背景・文字・境界線の色は semantic token
            で指定し、ライト／ダークの切り替えに対応させています。
          </Text>
        </Card.Header>
        <Card.Body>
          <SimpleGrid columns={{ base: 2, md: 3 }} gap="group">
            {colors.map(({ name, usage }) => (
              <Stack key={name} gap="inline">
                {/* This background is the data being demonstrated, not UI decoration. */}
                <Box h="20" bg={name} layerStyle="tokenSwatch" />
                <Code alignSelf="start">{name}</Code>
                <Text textStyle="caption" layerStyle="mutedText">
                  {usage}
                </Text>
              </Stack>
            ))}
          </SimpleGrid>
        </Card.Body>
      </Card.Root>
      <Card.Root variant="outline">
        <Card.Body gap="group">
          <Heading size="md">余白の指定例</Heading>
          <Box layerStyle="tokenExample" p="card">
            <Stack gap="group">
              <Heading size="sm">カードの内側の余白</Heading>
              <Text textStyle="sm" layerStyle="mutedText">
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
