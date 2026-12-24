import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import katex from 'katex';

// $...$ and $$...$$ become MathML at build time. Browsers draw it themselves: no script, no extra fonts.
const tex = (displayMode) => (node) => ({
  raw: katex.renderToString(node.value, { displayMode, output: 'mathml', throwOnError: true }),
  mdxExpressions: false,
});

export default defineConfig({
  site: 'https://utkarshanand140.github.io',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [mdx()],
  markdown: {
    processor: satteri({ features: { math: true }, mdastPlugins: [{ name: 'math', math: tex(true), inlineMath: tex(false) }] }),
    shikiConfig: { theme: 'github-dark-default' },
  },
});
