import { Heading, Stack, Text } from "@chakra-ui/react";

// https://chakra-ui.com/docs/components/heading
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Stack gap="inline">
      <Text textStyle="eyebrow" layerStyle="brandText">
        {eyebrow}
      </Text>
      <Heading as="h1" size={{ base: "2xl", md: "3xl" }} variant="page">
        {title}
      </Heading>
      <Text textStyle="body" layerStyle="mutedText">
        {description}
      </Text>
    </Stack>
  );
}
