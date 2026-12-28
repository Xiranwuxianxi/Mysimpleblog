import { postUrl, publicPosts } from '../lib/ai-content';
export const prerender = true;

export async function GET() {
  const posts = await publicPosts();
  const text = [
    '# 希燃呀 · 公开博客文章', '',
    '> 以下内容仅来自已公开发布、非草稿的博客文章；引用请使用各篇原文链接。', '',
    ...posts.flatMap((post) => [
      `# ${post.data.title}`, '',
      `原文：${postUrl(post.id)}`, '作者：Avero',
      `发布日期：${post.data.pubDate.toISOString().slice(0, 10)}`,
      `分类：${post.data.category}`, `摘要：${post.data.description}`, '',
      post.body || post.data.description, '', '---', '',
    ]),
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
