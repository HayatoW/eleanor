import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

// Keep Chakra's default recipes and scales; only add application-level decisions.
// https://chakra-ui.com/docs/theming/overview
const config = defineConfig({
  strictTokens: true,
  globalCss: {
    body: { bg: "canvas", color: "fg" },
    html: { colorPalette: "teal" },
  },
  theme: {
    tokens: {
      sizes: {
        sidebar: { value: "15rem" },
        sidebarRail: { value: "4.5rem" },
        header: { value: "4rem" },
      },
    },
    // Semantic aliases express intent. Changing a role updates the app AND stories.
    // https://chakra-ui.com/docs/theming/semantic-tokens
    semanticTokens: {
      colors: {
        canvas: { value: { base: "{colors.gray.50}", _dark: "{colors.gray.950}" } },
      },
      spacing: {
        gutter: { value: "{spacing.6}", description: "Desktop page inset" },
        gutterCompact: { value: "{spacing.4}", description: "Mobile page inset" },
        section: { value: "{spacing.8}", description: "Between page sections" },
        card: { value: "{spacing.6}", description: "Card and drawer inset" },
        group: { value: "{spacing.4}", description: "Related elements" },
        inline: { value: "{spacing.2}", description: "Closely related elements" },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
export default system;
