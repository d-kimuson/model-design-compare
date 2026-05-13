# Coding Process

## Standard Flow

1. 目的と変更範囲を確認する。
2. 小さく実装する。
3. 型チェック・lint・build を通す。
4. shadcn/ui コンポーネントが必要な場合は CLI で追加する。

## Commands

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm test
```

変更ファイル中心の確認:

```bash
pnpm gatecheck check
```

## Definition of Done

- `pnpm typecheck` が成功している。
- `pnpm lint` が成功している。
- `pnpm build` が成功している。
- テストを追加/変更した場合は `pnpm test` が成功している。
- `pnpm-lock.yaml` に TanStack incident の悪性バージョンが含まれていない。
