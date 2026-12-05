import { defineLayerStyles } from "@chakra-ui/react";

// Reusable visual treatments, independent of page-specific layout.
// https://chakra-ui.com/docs/styling/layer-styles
export const layerStyles = defineLayerStyles({
  canvas: { value: { bg: "canvas", color: "fg" } },
  mutedText: { value: { color: "fg.muted" } },
  subtleText: { value: { color: "fg.subtle" } },
  brandText: { value: { color: "brand.fg" } },
  brandMark: { value: { bg: "brand.solid", color: "brand.contrast", borderRadius: "lg" } },
  brandTile: { value: { bg: "brand.subtle", color: "brand.fg", borderRadius: "lg" } },
  inset: { value: { bg: "bg.subtle", borderRadius: "lg" } },
  outlinedInset: { value: { bg: "bg.subtle", borderRadius: "lg", borderWidth: "1px" } },
  tokenExample: {
    value: {
      bg: "brand.subtle",
      borderWidth: "1px",
      borderStyle: "dashed",
      borderColor: "brand.emphasized",
      borderRadius: "lg",
    },
  },
  tokenSwatch: { value: { borderWidth: "1px", borderRadius: "lg" } },
  spacingBar: { value: { bg: "brand.solid", borderRadius: "sm" } },
  dividedRow: { value: { borderBottomWidth: "1px", _last: { borderBottomWidth: "0" } } },
});
