# model-design-compare

モデルごとのフロントエンドデザイン実装力を比較するための検証リポジトリです。

## Stack

- TanStack Start (pre-rendered SPA)
- React 19
- shadcn/ui
- Tailwind CSS v4
- pnpm

## Setup

```bash
pnpm install
pnpm dev
```

## Checks

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm test
```

## Supply-chain note

TanStack npm supply-chain compromise (2026-05-11) の影響を避けるため、`@tanstack/*` は該当悪性バージョンを避けて安全な既知バージョンに固定しています。`pnpm-workspace.yaml` では `minimumReleaseAge` も設定しています。
