import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Storybook はコミット済みのルートツリーを使います。ルートの生成とコード分割は
// アプリ側の Vite に任せ、ここでは実行しません。
export default defineConfig({ plugins: [react()] });
