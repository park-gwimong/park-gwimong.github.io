import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkCjkEmphasis from './plugins/remark-cjk-emphasis.mjs';

export default defineConfig({
  site: 'https://park-gwimong.github.io',
  trailingSlash: 'always',
  // Astro 7 기본값('jsx')은 요소 사이 공백을 없앤다. 기존 글 간격을 유지한다
  compressHTML: true,

  integrations: [sitemap()],

  markdown: {
    processor: unified({ remarkPlugins: [remarkCjkEmphasis] }),
    syntaxHighlight: 'shiki',
    shikiConfig: {
      // 라이트/다크 테마를 함께 출력하고, 다크 모드에서는 CSS 변수로 전환한다
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: false,
    },
  },

  build: {
    format: 'directory',
  },
});
