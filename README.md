# Eleanor

[![Built by Devin](https://raw.githubusercontent.com/club-cog/built-by-devin/main/badges/built-by-devin.svg)](https://devin.ai)

Chakra UI v3 と TanStack Router による、読み解きやすさを大切にした SPA のリファレンス実装です。Chakra の標準コンポーネントを直接組み合わせ、独自の UI SDK や大きな抽象化は加えていません。

## ローカル開発

Node.js 24 と npm が必要です。nvm を使う場合は `nvm use` でバージョンを切り替えられます。

```sh
npm ci
npm run dev
```

アプリは `http://localhost:5173`、Storybook は `npm run storybook` で `http://localhost:6006` に起動します。
依存インストール後は `postinstall` がカスタムトークンの型を生成します。テーマを編集した際は `npm run typegen` を実行してください。

- `npm run typecheck`: TypeScript の型チェック
- `npm run build`: 型チェックと本番ビルド（出力先: `dist/`）
- `npm run preview`: ビルド結果をローカルで確認
- `npm run lint`: oxlint による静的解析（警告もエラー扱い）
- `npm run format`: oxfmt でコードを整形
- `npm run format:check`: 整形済みかを確認
- `npm run storybook`: コンポーネントと利用例を対話的に確認
- `npm run build-storybook`: Storybook の静的ビルド（`storybook-static/`）
- `npm run typegen`: Chakra のトークン型を生成（生成先の `node_modules/` はコミットしません）

CI では lint・format・型チェック・アプリと Storybook の両ビルドを実行します。

全画面の Workspace と最初から開いた Side peek / Open は Canvas 専用です。Controls とテーマの更新を保ちつつ、Docs 全体へのスクロールやモーダルの干渉を避けています。その他のコンポーネントには Autodocs を生成します。

## 試せること

- **ヘッダーとサイドメニュー**: デスクトップでは下部のボタンでラベル付き／アイコンのみを切り替えます。モバイルではヘッダーのメニューボタンから Drawer を開きます。
- **サイドピーク**: 概要のプロジェクト名から右側の Drawer で詳細を表示します。Esc・背景クリック・閉じるボタンに対応し、閉じると起点へフォーカスが戻ります。狭い画面では全幅です。
- **一覧**: プロジェクト名の検索とステータス絞り込み、該当なし表示とリセットを試せます。データは架空・固定で、API や保存機能はありません。
- **トークン**: `/tokens` は実際のテーマから色と余白を表示します。ヘッダーでライト／ダークを切り替えられます。
- **Storybook**: トークン、アプリ全体、一覧、サイドピークの通常・開いた状態・完了状態を収録しています。ツールバーの theme で明暗を切り替えます（Storybook 内ではアプリの切替よりツールバーを優先します）。

## 構成と設計の約束

| 場所                                  | 役割                                                             |
| ------------------------------------- | ---------------------------------------------------------------- |
| `src/theme/system.ts`                 | テーマの入口とトークン定義。`defaultConfig` に共通スタイルを追加 |
| `src/theme/recipes.ts`                | Button・Badge・Heading・Link の用途別スタイル                    |
| `src/theme/slot-recipes.ts`           | AppShell・Card・Drawer・Table・Avatar の部位別スタイル           |
| `src/theme/text-styles.ts`            | 見出し補助・本文・注記などの文字スタイル                         |
| `src/theme/layer-styles.ts`           | 共通の文字色・背景・枠線・装飾                                   |
| `src/components/ui/provider.tsx`      | アプリ／Storybook 共通の ChakraProvider + next-themes            |
| `src/components/layout/app-shell.tsx` | ヘッダー、開閉メニュー、モバイルナビゲーション                   |
| `src/features/projects/`              | 架空データ、一覧、詳細 Drawer                                    |
| `src/routes/`                         | TanStack Router のファイルルート                                 |
| `src/stories/`                        | 実際のコンポーネントを使う CSF stories                           |
| `.storybook/`                         | 共通 Provider、テーマ切替、Storybook 専用 Vite 設定              |

### 余白と色

Chakra の 4px ベースの標準スケールを変更せず、`semanticTokens.spacing` に役割を追加しています。

| トークン        | 標準スケール参照 | 用途                           |
| --------------- | ---------------- | ------------------------------ |
| `inline`        | `2` (8px)        | アイコンとラベルなど、近い要素 |
| `group`         | `4` (16px)       | 関連する要素の間隔             |
| `card`          | `6` (24px)       | カード・Drawer の内側          |
| `section`       | `8` (32px)       | セクション同士の間隔           |
| `gutterCompact` | `4` (16px)       | モバイルのページ余白           |
| `gutter`        | `6` (24px)       | md 以上のページ余白            |

構造的な余白は `gap="section"`、`p="card"` などで指定し、小さな調整には標準トークンを使います。ページ余白は `p={{ base: "gutterCompact", md: "gutter" }}` で統一しています。CLI の型生成で独自トークンの入力補完を利用できます。`strictTokens` は有効にせず、`auto`・`0`・`1px` の境界線などは標準の CSS 値を素直に使います。

色はテーマ内で `bg`、`fg.muted`、`border` といった標準 semantic token を優先します。追加色はアプリ背景の `canvas` と、標準の teal の明暗に追従する `brand` の semantic palette です。ブランドの色相は `system.ts` の `brand` の参照先だけで変更でき、`html` の `colorPalette` をアプリ・Storybook・Portal が共有します。標準 recipe を継承し、用途別の variant や部位のスタイルだけを拡張しています。

### 見た目と配置の境界

色・文字・背景・枠線・角丸・ホバー／現在地の表示は `src/theme/` に定義します。コンポーネント内にスタイルオブジェクトを再定義せず、Chakra の標準 API で参照します。

| 目的                     | テーマの定義           | 画面側の使用例                                               |
| ------------------------ | ---------------------- | ------------------------------------------------------------ |
| 単一の要素の共通スタイル | `recipes`              | `<Button variant="navigation">`                              |
| 複数の部位の共通スタイル | `slotRecipes`          | `<Drawer.Root variant="sidePeek">`                           |
| アプリ独自の複数部位     | `slotRecipes.appShell` | `useSlotRecipe({ key: "appShell" })` → `css={styles.header}` |
| 文字のサイズ・太さ・行間 | `textStyles`           | `<Text textStyle="caption">`                                 |
| 文字色・背景・枠線など   | `layerStyles`          | `<Text layerStyle="mutedText">`                              |

たとえばナビ項目のホバー・現在地表示は Button の `navigation` variant、一覧の行から開くボタンは `projectLink` variant です。Card の `composition="projectList"` はヘッダー・本文・フッターの共通余白を、Drawer の `variant="sidePeek"` は各部位の余白と区切り線を定義します。プロジェクトデータには色を持たせず、Badge の `status` variant がステータスに応じた色を決めます。

画面固有の配置（Flex の向き・gap・幅・位置・レスポンシブな表示切り替え）は style props に残します。これは画面の構造を読めるようにするためです。既存の `size`・`variant`・`shape` は標準 recipe の選択なので、そのまま使用します。たとえば Progress の角丸には独自の指定を足さず、標準の `shape="full"` を使います。

トークン一覧の `bg={name}` とトークン参照による棒の幅だけは、表示対象のデータそのものです。テーマに値を複製せず、実際のトークンを表示します。recipe や style の追加・変更後は `npm run typegen` で型を更新してください（`postinstall` と型チェックでも実行されます）。

### アクセシビリティ

ナビゲーションには現在地とラベルを付け、スキップリンクを用意しています。サイドピークは非モーダルにせず、Drawer のフォーカストラップ・Esc・スクロールロック・フォーカス復帰を利用します。アイコンのみのボタンには名前を付けています。

## 参照した公式ドキュメント

該当するコードにもリンクをコメントで残しています。

- [Chakra UI: Installation / Provider](https://chakra-ui.com/docs/get-started/installation)
- [Theming overview / createSystem / strictTokens](https://chakra-ui.com/docs/theming/overview)
- [Design tokens](https://chakra-ui.com/docs/theming/tokens)
- [Semantic tokens](https://chakra-ui.com/docs/theming/semantic-tokens)
- [Recipes](https://chakra-ui.com/docs/theming/recipes)
- [Slot recipes](https://chakra-ui.com/docs/theming/slot-recipes)
- [Text styles](https://chakra-ui.com/docs/styling/text-styles)
- [Layer styles](https://chakra-ui.com/docs/styling/layer-styles)
- [CLI / typegen と CI](https://chakra-ui.com/docs/get-started/cli)
- [Composition / asChild](https://chakra-ui.com/docs/components/concepts/composition)
- [Responsive design](https://chakra-ui.com/docs/styling/responsive-design)
- [Drawer](https://chakra-ui.com/docs/components/drawer)
- [Color mode](https://chakra-ui.com/docs/components/concepts/color-mode)
- [Chakra UI + Storybook](https://chakra-ui.com/docs/get-started/frameworks/storybook)
- [TanStack Router: history types](https://tanstack.com/router/latest/docs/framework/react/guide/history-types)

## ルーティング

`/` が概要、`/tokens` がデザイントークン、`/about` が実装ガイドです。`src/routes/` にルートを追加します。
`src/routeTree.gen.ts` は Vite のルータープラグインが生成します。直接編集せず、ルート変更時は生成結果もコミットしてください。

静的ホスティングでは、アセット以外のリクエストを `index.html` にフォールバックさせてください。これにより、`/about` への直接アクセスやリロードでもルーターが URL を解決できます。
