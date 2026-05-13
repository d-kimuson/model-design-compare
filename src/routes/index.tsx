import { createFileRoute } from '@tanstack/react-router';
import type { FC } from 'react';

const HomePage: FC = () => (
  <main className="min-h-screen bg-background text-foreground">
    <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-24">
      <p className="mb-4 text-sm font-medium tracking-[0.24em] text-muted-foreground uppercase">
        Model Design Compare
      </p>
      <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-balance md:text-7xl">
        モデルごとのデザインパワーを比較する実験場
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
        TanStack Start と shadcn/ui を土台に、各モデルの実装を worktree で切り替えながら検証します。
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {['TanStack Start', 'shadcn/ui', 'Static SPA'].map((label) => (
          <div
            key={label}
            className="rounded-2xl border bg-card p-5 text-card-foreground shadow-sm"
          >
            <p className="text-sm font-medium">{label}</p>
          </div>
        ))}
      </div>
    </section>
  </main>
);

const renderHomePage = () => <HomePage />;

export const Route = createFileRoute('/')({
  component: renderHomePage,
});
