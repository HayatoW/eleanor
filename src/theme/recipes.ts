import { defineRecipe } from "@chakra-ui/react";

// 独自の UI コンポーネントに置き換えず、Chakra 標準の recipe を拡張します。
// https://chakra-ui.com/docs/theming/recipes#theme-usage
export const recipes = {
  button: defineRecipe({
    variants: {
      variant: {
        navigation: {
          color: "fg.muted",
          bg: "transparent",
          _hover: { bg: "bg.muted" },
          _currentPage: {
            bg: "brand.subtle",
            color: "brand.fg",
            _hover: { bg: "brand.subtle" },
          },
        },
        projectLink: {
          px: "0",
          py: "1",
          h: "auto",
          textAlign: "start",
          whiteSpace: "normal",
          justifyContent: "start",
          color: "fg",
          _hover: { color: "brand.fg" },
        },
      },
    },
  }),
  badge: defineRecipe({
    base: { whiteSpace: "nowrap" },
    variants: {
      tone: { neutral: { colorPalette: "gray" } },
      // データにはステータスだけを持たせ、配色はテーマ側で決めます。
      status: {
        進行中: { colorPalette: "brand" },
        レビュー待ち: { colorPalette: "purple" },
        完了: { colorPalette: "gray" },
      },
    },
  }),
  heading: defineRecipe({
    variants: { variant: { page: { letterSpacing: "tight" }, brand: { letterSpacing: "tight" } } },
  }),
  link: defineRecipe({
    variants: {
      variant: {
        documentation: {
          color: "brand.fg",
          fontSize: "sm",
          _hover: { textDecoration: "underline" },
        },
        muted: { color: "fg.muted", _hover: { textDecoration: "underline" } },
      },
    },
  }),
};
