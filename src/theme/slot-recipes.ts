import { defineSlotRecipe } from "@chakra-ui/react";
import {
  avatarAnatomy,
  cardAnatomy,
  drawerAnatomy,
  progressAnatomy,
  tableAnatomy,
} from "@chakra-ui/react/anatomy";

// Multipart component styles are selected at the root and shared with its slots.
// https://chakra-ui.com/docs/theming/slot-recipes#theme-usage
export const slotRecipes = {
  appShell: defineSlotRecipe({
    slots: ["skipLink", "sidebar", "header", "main", "footer", "toggleArea"],
    base: {
      skipLink: {
        position: "fixed",
        top: "2",
        left: "2",
        zIndex: "skipNav",
        bg: "bg",
        transform: "translateY(-200%)",
        _focus: { transform: "translateY(0)" },
      },
      sidebar: { borderRightWidth: "1px", bg: "bg" },
      header: { borderBottomWidth: "1px", bg: "bg" },
      main: { outline: "none" },
      footer: { textStyle: "caption", color: "fg.muted" },
      toggleArea: { borderTopWidth: "1px" },
    },
  }),
  card: defineSlotRecipe({
    slots: cardAnatomy.keys(),
    variants: {
      size: { md: { root: { "--card-padding": "spacing.card" } } },
      composition: {
        projectList: {
          root: { overflow: "hidden" },
          header: { pb: "card" },
          body: { p: "0" },
          footer: { borderTopWidth: "1px", px: "card", py: "group" },
        },
      },
    },
  }),
  drawer: defineSlotRecipe({
    slots: drawerAnatomy.keys(),
    variants: {
      variant: {
        sidePeek: {
          header: { p: "card", borderBottomWidth: "1px" },
          body: { p: "card" },
          footer: { p: "card", borderTopWidth: "1px" },
        },
        navigation: { body: { p: "0" } },
      },
    },
  }),
  table: defineSlotRecipe({
    slots: tableAnatomy.keys(),
    variants: { appearance: { projects: { header: { "& tr": { bg: "bg.subtle" } } } } },
  }),
  progress: defineSlotRecipe({
    slots: progressAnatomy.keys(),
    base: { track: { rounded: "full" } },
  }),
  avatar: defineSlotRecipe({
    slots: avatarAnatomy.keys(),
    variants: {
      tone: {
        neutral: { root: { colorPalette: "gray" } },
        brand: { root: { colorPalette: "brand" } },
      },
    },
  }),
};
