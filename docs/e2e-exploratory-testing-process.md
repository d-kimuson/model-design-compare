# E2E Exploratory Testing Process

## Scope

Web UI の目視・操作確認を行う。長時間起動する dev server は直接起動せず、`pueue` で管理する。

## Start App

```bash
pueue add -- pnpm dev
pueue status
pueue log <task-id>
```

デフォルトは Vite の表示する localhost URL を使う。

## Checklist

- `/` が表示される。
- レイアウトが崩れていない。
- コンソールに重大な runtime error がない。
- キーボード操作・フォーカス表示に明らかな破綻がない。

## Stop App

```bash
pueue kill <task-id>
pueue remove <task-id>
```
