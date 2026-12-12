// @ts-check
import { defineConfig } from 'astro/config';
import angular from '@analogjs/astro-angular';

// https://astro.build/config
export default defineConfig({
  site: 'https://blog.fusho-takahashi.me',
  output: 'static',
  build: {
    assets: 'assets',
  },
  // UI の部品は src/components/ に Angular のスタンドアロンコンポーネントとして置く。
  // client:* を付けなければビルド時に静的な HTML になり、JS は送られない。
  integrations: [angular()],
  vite: {
    ssr: {
      // voltage は部分コンパイル済みの Angular ライブラリなので、SSR でも Vite に通してリンクさせる
      noExternal: ['@fusho-takahashi/voltage'],
    },
  },
});
