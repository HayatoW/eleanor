import { defineLayerStyles } from "@chakra-ui/react";

// 画面固有の配置とは分けて、共通の背景・枠線・文字色などを定義します。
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
