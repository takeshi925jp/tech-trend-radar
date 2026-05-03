# Claude Code プロンプト集
## Tech Trend Radar — React × GitHub Pages

---

## 📌 使い方
1. ターミナルで `claude` と打って起動
2. 以下のプロンプトをそのままコピペして貼り付ける
3. 順番通りに進めるのがおすすめ

---

## PHASE 01 ── プロジェクト初期構築

### 1-1. プロジェクト生成
```
React + Vite + TypeScript でプロジェクトを作成してください。
プロジェクト名は「tech-trend-radar」です。
合わせて Tailwind CSS もセットアップしてください。
作成後、不要なサンプルコード（App.tsxのデフォルト内容など）を綺麗に削除してください。
```

### 1-2. ディレクトリ構成の整備
```
以下のディレクトリ構成を作成してください。

src/
  components/   # UIコンポーネント
  hooks/        # カスタムフック
  utils/        # ユーティリティ関数
  types/        # TypeScript型定義
  constants/    # 定数（カテゴリ定義など）
```

### 1-3. GitHub Pages 向け Vite 設定
```
vite.config.ts を編集して、GitHub Pages へのデプロイに対応させてください。
base を '/tech-trend-radar/' に設定してください。
```

---

## PHASE 02 ── アプリ本体の実装

### 2-1. 型定義
```
src/types/index.ts に以下の TypeScript 型を定義してください。

- NewsItem: ニュース記事（id, title, url, score, category, source, publishedAt）
- Category: 'AI' | 'Security' | 'Cloud' | 'Frontend' | 'Infra' | 'Other'
- TrendScore: カテゴリごとのスコア集計結果
```

### 2-2. カテゴリ定数
```
src/constants/categories.ts に以下を定義してください。

- CATEGORIES: カテゴリ名の配列（AI, Security, Cloud, Frontend, Infra, Other）
- CATEGORY_COLORS: カテゴリごとの表示色（16進数カラーコード）
- CATEGORY_KEYWORDS: カテゴリを判定するためのキーワード配列
  例）AI → ['ai', 'llm', 'gpt', 'machine learning', 'openai', 'claude']
```

### 2-3. Hacker News APIフック
```
src/hooks/useHackerNews.ts を作成してください。

Hacker News の公開API（https://hacker-news.firebaseio.com/v0/）を使い、
トップストーリーの上位30件を取得するカスタムフックです。

要件：
- 取得データを NewsItem 型にマッピングする
- loading / error 状態を返す
- 15分ごとに自動再フェッチする
- 前回のデータを localStorage にキャッシュする
- カテゴリはタイトルのキーワードで自動分類する
```

### 2-4. トレンドスコア計算ユーティリティ
```
src/utils/trendScore.ts を作成してください。

NewsItem の配列を受け取り、カテゴリごとの TrendScore を計算する関数を実装してください。
スコアは各カテゴリの記事数 × 平均スコアで算出してください。
レーダーチャート用に 0〜100 に正規化した値も返してください。
```

------------------------------------------------------------------------------------------------------------------------------------------------------

### 2-5. レーダーチャートコンポーネント
```
src/components/TrendRadar.tsx を作成してください。

recharts ライブラリを使って、ITトレンドのレーダーチャートを表示するコンポーネントです。

要件：
- props: scores: TrendScore[]
- カテゴリを軸に、スコアをレーダー表示
- ダークテーマ（背景 #0a0e1a 系）でスタイリング
- アニメーション付き（recharts の isAnimationActive）
- レスポンシブ対応（ResponsiveContainer 使用）
```

### 2-6. ニュースカードコンポーネント
```
src/components/NewsCard.tsx を作成してください。

1件のニュース記事を表示するカードコンポーネントです。

要件：
- props: item: NewsItem
- タイトル・スコア・カテゴリバッジ・ソース・公開日時を表示
- タイトルクリックで元記事を新しいタブで開く
- Tailwind CSS でスタイリング（ダークテーマ）
- ホバー時にアニメーション
```

### 2-7. フィルタ・検索バーコンポーネント
```
src/components/FilterBar.tsx を作成してください。

ニュースのフィルタリングUIコンポーネントです。

要件：
- カテゴリ選択ボタン（全て／AI／Security／Cloud／Frontend／Infra）
- キーワード検索テキストボックス
- ソート切り替え（スコア順 / 新着順）
- props: onFilterChange コールバックで親に通知
```

### 2-8. メインページの組み立て
```
src/App.tsx を実装してください。

これまで作成したコンポーネントを組み合わせてメインページを完成させてください。

レイアウト：
- ヘッダー（タイトル「Tech Trend Radar」・最終更新時刻）
- TrendRadar（上部、中央寄せ）
- FilterBar
- NewsCard の一覧（グリッドレイアウト）
- フッター

ダークテーマで統一し、全体的にスタイリッシュなデザインにしてください。
```

---

## PHASE 03 ── テスト自動化

### 3-1. テスト環境セットアップ
```
Vitest と React Testing Library のセットアップをしてください。

以下をインストールして設定ファイルも作成してください：
- vitest
- @testing-library/react
- @testing-library/user-event
- @testing-library/jest-dom
- jsdom
- msw（APIモック用）

vite.config.ts の test 設定と、src/test/setup.ts も作成してください。
package.json に "test" と "test:coverage" スクリプトも追加してください。
```

### 3-2. ユーティリティ関数のテスト
```
src/utils/trendScore.test.ts を作成してください。

trendScore.ts のテストを書いてください。

テストケース：
- 空配列を渡したとき、全カテゴリのスコアが 0 になること
- AI カテゴリの記事が多いとき、AI のスコアが最も高くなること
- スコアが 0〜100 の範囲に正規化されること
```

### 3-3. コンポーネントのテスト
```
src/components/NewsCard.test.tsx を作成してください。

NewsCard コンポーネントのテストを書いてください。

テストケース：
- タイトルが正しく表示されること
- カテゴリバッジが表示されること
- タイトルのリンクが正しい URL を持つこと
- スコアが表示されること
```

### 3-4. カスタムフックのテスト（APIモック）
```
src/hooks/useHackerNews.test.ts を作成してください。

msw を使って Hacker News API をモックし、useHackerNews フックをテストしてください。

テストケース：
- 正常取得時に NewsItem の配列が返ること
- ローディング中は loading が true になること
- APIエラー時に error が返ること
```

-------------------------------------------------------------------------------------------------------------------------------

## PHASE 04 ── GitHub Actions CI/CD

### 4-1. CI ワークフロー
```
.github/workflows/ci.yml を作成してください。

Pull Request 時に自動実行される CI ワークフローです。

ステップ：
1. Node.js 20 のセットアップ
2. npm ci でパッケージインストール
3. ESLint によるコードチェック
4. Vitest によるテスト実行
5. npm run build でビルド確認

トリガー：pull_request（mainブランチ向け）
```

### 4-2. CD ワークフロー（デプロイ）
```
.github/workflows/deploy.yml を作成してください。

main ブランチへの push 時に GitHub Pages へ自動デプロイするワークフローです。

ステップ：
1. Node.js 20 のセットアップ
2. npm ci
3. npm run build
4. peaceiris/actions-gh-pages を使って dist/ を gh-pages ブランチに push

トリガー：push to main
GitHub Actions の permissions: contents: write も設定してください。
```

---

## PHASE 05 ── デプロイ前チェック

### 5-1. デプロイ前の最終確認
```
デプロイ前に以下を確認・修正してください。

1. vite.config.ts の base が '/tech-trend-radar/' になっているか確認
2. package.json の "homepage" フィールドが設定されているか確認
3. public/ に favicon.ico があるか確認（なければプレースホルダーを作成）
4. index.html の <title> が "Tech Trend Radar" になっているか確認
5. npm run build を実行してエラーがないか確認
```

### 5-2. README の生成
```
README.md を作成してください。

内容：
- プロジェクト概要（Tech Trend Radar とは）
- 使用技術スタック
- ローカル開発手順（git clone から npm run dev まで）
- テスト実行方法
- デプロイ方法
- ライセンス（MIT）

日本語で書いてください。
```

---

## 🆘 困ったときのプロンプト

### エラーが出たとき
```
以下のエラーが発生しています。原因と修正方法を教えてください。

[エラーメッセージをここに貼り付け]
```

### コードレビューを頼む
```
src/components/TrendRadar.tsx のコードをレビューしてください。
改善点があれば修正もお願いします。
```

### 型エラーの修正
```
TypeScript の型エラーを全て修正してください。
tsc --noEmit を実行して確認してください。
```
