import { setupServer } from 'msw/node'

// デフォルトハンドラーなし — 各テストで handlers を追加する
export const server = setupServer()
