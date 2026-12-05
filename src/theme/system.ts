import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";
import { layerStyles } from "./layer-styles";
import { recipes } from "./recipes";
import { slotRecipes } from "./slot-recipes";
import { textStyles } from "./text-styles";

// Keep Chakra's default recipes and scales; only add application-level decisions.
// https://chakra-ui.com/docs/theming/overview
const config = defineConfig({
  globalCss: {
    body: { bg: "canvas", color: "fg" },
    html: { colorPalette: "brand" },
  },
  theme: {
    recipes,
    slotRecipes,
    textStyles,
    layerStyles,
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
        // Alias Chakra's complete semantic palette, including its dark values.
        // Change the source palette here; components never name the brand hue.
        // https://chakra-ui.com/docs/theming/customization/colors
        brand: {
          solid: { value: "{colors.teal.solid}" },
          contrast: { value: "{colors.teal.contrast}" },
          fg: { value: "{colors.teal.fg}" },
          subtle: { value: "{colors.teal.subtle}" },
          muted: { value: "{colors.teal.muted}" },
          emphasized: { value: "{colors.teal.emphasized}" },
          focusRing: { value: "{colors.teal.focusRing}" },
          border: { value: "{colors.teal.border}" },
        },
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
