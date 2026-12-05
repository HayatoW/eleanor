import { defineTextStyles } from "@chakra-ui/react";

// Typography roles; colors and surfaces belong to layer styles / recipes.
// https://chakra-ui.com/docs/styling/text-styles
export const textStyles = defineTextStyles({
  body: { value: { fontSize: "sm", lineHeight: "tall" } },
  caption: { value: { fontSize: "xs" } },
  hint: { value: { fontSize: "xs", lineHeight: "tall" } },
  label: { value: { fontSize: "sm", fontWeight: "medium" } },
  sectionLabel: { value: { fontSize: "xs", fontWeight: "medium" } },
  eyebrow: { value: { fontSize: "xs", fontWeight: "semibold", letterSpacing: "wider" } },
  step: { value: { fontSize: "xs", fontWeight: "semibold" } },
  category: { value: { fontSize: "xs", fontWeight: "normal" } },
  metric: { value: { fontWeight: "medium" } },
  sourcePath: { value: { whiteSpace: "normal", wordBreak: "break-all" } },
});
