import { ChakraProvider } from "@chakra-ui/react";
import { ThemeProvider, type ThemeProviderProps } from "next-themes";

import { system } from "../../theme/system";

// The same provider is used by the SPA and Storybook; no separate story theme.
// https://chakra-ui.com/docs/get-started/installation
// https://chakra-ui.com/docs/components/concepts/color-mode
export function Provider(props: ThemeProviderProps) {
  return (
    <ChakraProvider value={system}>
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem={false}
        disableTransitionOnChange
        storageKey="eleanor-color-mode"
        {...props}
      />
    </ChakraProvider>
  );
}
