import { defineTextStyles } from "@chakra-ui/react";

// 用途ごとの文字スタイルを定義します。色や背景は layerStyles・recipe で指定します。
// https://chakra-ui.com/docs/styling/text-styles
export const textStyles = defineTextStyles({
  // 標準の sm は行間も変えるため、サイズだけを指定して親の行間を保ちます。
  small: { value: { fontSize: "sm" } },
  body: { value: { fontSize: "sm", lineHeight: "tall" } },
  caption: { value: { fontSize: "xs" } },
  hint: { value: { fontSize: "xs", lineHeight: "tall" } },
  // 標準の label と名前を分け、固定の行間がマージされないようにします。
  uiLabel: { value: { fontSize: "sm", fontWeight: "medium" } },
  sectionLabel: { value: { fontSize: "xs", fontWeight: "medium" } },
  eyebrow: { value: { fontSize: "xs", fontWeight: "semibold", letterSpacing: "wider" } },
  step: { value: { fontSize: "xs", fontWeight: "semibold" } },
  category: { value: { fontSize: "xs", fontWeight: "normal" } },
  metric: { value: { fontWeight: "medium" } },
  sourcePath: { value: { whiteSpace: "normal", wordBreak: "break-all" } },
});
