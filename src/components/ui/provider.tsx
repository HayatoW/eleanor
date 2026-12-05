import { ChakraProvider } from "@chakra-ui/react";
import { ThemeProvider, type ThemeProviderProps } from "next-themes";

import { system } from "../../theme/system";

// SPA と Storybook で同じ Provider を使い、テーマを別々に定義しません。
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
