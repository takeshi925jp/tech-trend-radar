# tech-trend-radar

Hacker News の公開 API からトップ記事を取得し、カテゴリ別のトレンドをレーダーチャートで可視化する React アプリ。

## 技術スタック

- **React 19** + **Vite 8** + **TypeScript**
- **Tailwind CSS v4**（`@tailwindcss/vite` プラグイン方式）
- **recharts** — レーダーチャート
- **Vitest** + **React Testing Library** + **MSW** — テスト
- デプロイ先：**GitHub Pages**（`/tech-trend-radar/` ベース）

## ディレクトリ構成

```
src/
  components/       # UIコンポーネント
  hooks/            # カスタムフック
  utils/            # ユーティリティ関数
  types/            # TypeScript型定義
  constants/        # 定数（カテゴリ定義など）
  test/             # テスト共通設定（setup.ts / server.ts）
  App.tsx           # ルートコンポーネント
  main.tsx          # エントリポイント
  index.css         # @import "tailwindcss" のみ
.github/workflows/
  ci.yml            # PR 時の Lint / Test / Build
  deploy.yml        # main push 時の GitHub Pages デプロイ
```

## 実装済みファイル

### `src/types/index.ts`
- `Category` — `'AI' | 'Security' | 'Cloud' | 'Frontend' | 'Infra' | 'Other'`
- `NewsItem` — 記事1件（id, title, url, score, category, source, publishedAt）
- `TrendScore` — カテゴリ別集計（category, totalScore, count）

### `src/constants/categories.ts`
- `CATEGORIES` — Category の配列
- `CATEGORY_COLORS` — カテゴリ別16進数カラーコード（Record<Category, string>）
- `CATEGORY_KEYWORDS` — カテゴリ自動分類用キーワード配列（Record<Category, string[]>）

### `src/hooks/useHackerNews.ts`
Hacker News 公開 API からトップ30件を取得するカスタムフック。
- `https://hacker-news.firebaseio.com/v0/` を使用
- タイトルのキーワードでカテゴリを自動分類（CATEGORY_KEYWORDS を前から順に照合）
- `loading` / `error` / `items` / `refresh` を返す
- 15分ごとに自動再フェッチ（`setInterval`）
- 前回データを `localStorage`（キー: `hn_top_stories`）にキャッシュ
- HNItem → NewsItem マッピング済み（url なし記事は HN コメントページにフォールバック）

### `src/utils/trendScore.ts`
`NewsItem[]` を受け取りカテゴリ別スコアを計算する関数。
- `calculateTrendScores(items: NewsItem[]): NormalizedTrendScore[]`
- `totalScore = count × 平均スコア`
- `normalizedScore`（0〜100）はレーダーチャート用に正規化済み
- `NormalizedTrendScore` は `TrendScore` を extends し `normalizedScore: number` を追加

### `src/components/TrendRadar.tsx`
recharts を使ったレーダーチャートコンポーネント。
- props: `scores: NormalizedTrendScore[]`
- `ResponsiveContainer` でレスポンシブ対応
- ダークテーマ（背景 `#0a0e1a`、グリッド `#1e2a45`）
- カテゴリラベルに `CATEGORY_COLORS` のカラーを適用
- `isAnimationActive={true}`、800ms ease-out アニメーション
- カスタムツールチップ（カテゴリ名・スコア・記事数を表示）

### `src/components/NewsCard.tsx`
1件のニュース記事を表示するカードコンポーネント。
- props: `item: NewsItem`
- タイトル・スコア・カテゴリバッジ・ソース・公開日時を表示
- カード全体が `<a>` タグで、タイトルクリックで新しいタブに遷移
- カテゴリバッジは `CATEGORY_COLORS` の色を使用（背景は同色 15% 透明）
- ホバー時に `-translate-y-0.5` + `shadow-lg` アニメーション

### `src/components/FilterBar.tsx`
カテゴリ・キーワード・ソートのフィルタリング UI。
- props: `onFilterChange: (filter: FilterState) => void`
- `FilterState` / `CategoryFilter` / `SortOrder` を export（親で型安全に使用可能）
- カテゴリボタン（すべて／AI／Security／Cloud／Frontend／Infra／Other）
- キーワード検索テキストボックス（`type="search"`）
- ソートトグル（スコア順 / 新着順）

### `src/App.tsx`
メインページ。全コンポーネントを組み合わせたレイアウト。
- sticky ヘッダー（タイトル・最終更新時刻・更新ボタン）
- `TrendRadar` + `FilterBar` + `NewsCard` グリッド（1→2→3カラム）
- 初回ロード中はスケルトンカード表示
- `useMemo` でフィルタ・ソート結果をメモ化
- API エラー時にエラーバナー表示
- フッター（Hacker News API クレジット）

### `src/test/setup.ts` / `src/test/server.ts`
Vitest のグローバルセットアップ。
- `@testing-library/jest-dom` のマッチャーを登録
- MSW の `setupServer()` をシングルトンとして export
- `beforeAll` / `afterEach` / `afterAll` で MSW サーバーのライフサイクル管理

## 設定ファイル

### `vite.config.ts`
```ts
plugins: [react(), tailwindcss()],
base: '/tech-trend-radar/',
test: {
  environment: 'jsdom',
  globals: true,
  setupFiles: ['./src/test/setup.ts'],
  coverage: { provider: 'v8', reporter: ['text', 'html'] },
},
```

## テスト

テストファイルは対象ファイルと同じディレクトリに `*.test.ts(x)` として配置。

| ファイル | テスト内容 |
|---|---|
| `src/utils/trendScore.test.ts` | 空配列・カテゴリ集計・正規化範囲（9件） |
| `src/components/NewsCard.test.tsx` | 表示・リンク・カテゴリ色（9件） |
| `src/hooks/useHackerNews.test.ts` | 正常取得・ローディング・エラー処理（6件） |

## CI/CD

### `.github/workflows/ci.yml`
PR（main向け）時に自動実行：Lint → Test → Build

### `.github/workflows/deploy.yml`
main push 時に `dist/` を `gh-pages` ブランチへデプロイ（`peaceiris/actions-gh-pages@v4`）。  
GitHub Pages の Source を `gh-pages` ブランチに設定すること。

## 開発コマンド

```bash
npm run dev          # 開発サーバー起動
npm run build        # プロダクションビルド
npm run preview      # ビルド結果のプレビュー
npm test             # テスト実行（一度のみ）
npm run test:watch   # テスト監視モード
npm run test:coverage # カバレッジレポート生成
npm run lint         # ESLint チェック
```
