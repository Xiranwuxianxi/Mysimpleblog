import { postUrl, publicPosts } from '../lib/ai-content';
export const prerender = true;

export async function GET() {
  const posts = await publicPosts();
  const text = [
    '# 希燃呀 · 个人博客', '',
    '> Avero 的公开博客，记录 AI、技术、投资、成长与生活。', '',
    '## 公开文章', '',
    ...posts.map((post) => `- [${post.data.title}](${postUrl(post.id)}): ${post.data.description}`),
    '', '## 内容与站点索引', '',
    '- [文章正文汇总](https://xiranya.cn/myblogs/llms-full.txt)',
    '- [博客站点地图](https://xiranya.cn/myblogs/sitemap.xml)',
    '- [主站](https://xiranya.cn/)', '',
    '引用文章时请使用对应文章的规范链接，并保留作者、发布日期及观点语境。',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
