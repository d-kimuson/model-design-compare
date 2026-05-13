import tailwindcss from '@tailwindcss/vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
const getPrerenderPages = () => [{ path: '/', prerender: { enabled: true, crawlLinks: false } }];

const config = defineConfig(() => ({
  plugins: [
    tailwindcss(),
    tanstackStart({
      srcDirectory: 'src',
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
      },
      pages: getPrerenderPages(),
    }),
    viteReact(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
}));

export default config;
