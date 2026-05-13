# Coding Guideline

## TypeScript / React

- TypeScript は strict 前提。外部データを扱う場合は検証層を用意する。
- React component は `FC` 型注釈を使う。
- `useEffect` は外部システム同期が必要な場合に限定する。
- 派生値は state にせず render 時に計算する。

## Directory

- `src/routes/`: TanStack Router file-based routes
- `src/components/`: アプリケーション共有コンポーネント
- `src/components/ui/`: shadcn CLI 生成コンポーネント（直接編集しない）
- `src/lib/`: UI 非依存の小さな共通ユーティリティ

## Dependencies

- `@tanstack/*` は exact version を維持する。
- TanStack incident の悪性バージョン（例: `@tanstack/react-start@1.167.68`, `1.167.71`）を入れない。
- 新しい npm release を即時採用しない。`minimumReleaseAge` の制約を尊重する。
