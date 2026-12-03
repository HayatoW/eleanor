import { Box } from "@chakra-ui/react";
import { withThemeByClassName } from "@storybook/addon-themes";
import type { Preview } from "@storybook/react-vite";

import { Provider } from "../src/components/ui/provider";

// https://chakra-ui.com/docs/get-started/frameworks/storybook
const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    controls: { expanded: true },
    options: { storySort: { order: ["Foundations", "Layout", "Patterns"] } },
  },
  decorators: [
    withThemeByClassName({ defaultTheme: "light", themes: { light: "light", dark: "dark" } }),
    (Story, context) => (
      <Provider forcedTheme={context.globals.theme === "dark" ? "dark" : "light"}>
        <Box colorPalette="teal" color="fg" bg="canvas">
          <Story />
        </Box>
      </Provider>
    ),
  ],
};

export default preview;
