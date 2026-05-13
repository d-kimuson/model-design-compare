# AGENTS.md

## Project Overview

`model-design-compare` は、モデルごとのフロントエンドデザイン実装力を比較するための TanStack Start + shadcn/ui 検証リポジトリです。

```
request/build
  -> TanStack Start file routes (`src/routes/*`)
  -> React components / shadcn/ui (`src/components/*`)
  -> Tailwind CSS v4 theme (`src/styles.css`)
  -> pre-rendered static output (`dist/client/`)
```

## Key Decisions

- Single package 構成。アプリケーションコードは `src/` に置く。
- TanStack Start は pre-rendered SPA として使い、リクエスト時 SSR は前提にしない。
- TanStack supply-chain incident の悪性バージョンを避けるため、`@tanstack/*` は exact version で固定し、`minimumReleaseAge` を有効にする。
- `src/components/ui/` は shadcn CLI 生成物。直接編集せず、必要なら利用側の props/className/composition で調整する。

## Reference

- Coding guideline: `docs/coding-guideline.md`
- Coding process / Definition of Done: `docs/coding-process.md`
- Commit messages: `docs/commit_message.md`
- Branch naming: `docs/branch_naming.md`
- E2E exploratory testing: `docs/e2e-exploratory-testing-process.md`
