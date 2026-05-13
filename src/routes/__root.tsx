import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router';
import type { FC, PropsWithChildren, ReactNode } from 'react';
import appCss from '../styles.css?url';

const App: FC = () => <Outlet />;

const RootDocument: FC<PropsWithChildren> = ({ children }) => (
  <html lang="ja">
    <head>
      <HeadContent />
    </head>
    <body>
      {children}
      <Scripts />
    </body>
  </html>
);

const renderApp = () => <App />;

const renderRootDocument = ({ children }: { children: ReactNode }) => (
  <RootDocument>{children}</RootDocument>
);

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Model Design Compare' },
      {
        name: 'description',
        content: 'モデルごとのフロントエンドデザイン実装力を比較するための検証リポジトリ',
      },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: renderRootDocument,
  component: renderApp,
});
