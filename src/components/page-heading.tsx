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
      <Text fontSize="xs" color="brand.fg" fontWeight="semibold" letterSpacing="wider">
        {eyebrow}
      </Text>
      <Heading as="h1" size={{ base: "2xl", md: "3xl" }} letterSpacing="tight">
        {title}
      </Heading>
      <Text color="fg.muted" fontSize="sm" lineHeight="tall">
        {description}
      </Text>
    </Stack>
  );
}
