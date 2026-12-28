// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';

const base = '/myblogs';

/**
 * Remark plugin: prepend the site base path to absolute Markdown links/images.
 * Allows authors to write `/images/photo.jpg` and have it resolve to
 * `/myblogs/images/photo.jpg` after build.
 */
function remarkBasePath() {
  /**
   * @param {any} tree
   */
  return function transformer(tree) {
    /**
     * @param {any} node
     */
    function walk(node) {
      if (
        (node.type === 'image' || node.type === 'link') &&
        node.url &&
        node.url.startsWith('/')
      ) {
        node.url = base + node.url;
      }
      if (Array.isArray(node.children)) {
        node.children.forEach(walk);
      }
    }
    walk(tree);
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://xiranya.cn',
  base,
  trailingSlash: 'always',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkBasePath],
    }),
  },
});
