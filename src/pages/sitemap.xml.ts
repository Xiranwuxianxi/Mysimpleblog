import { getCollection } from 'astro:content';

export const prerender = true;

export async function GET() {
  const posts = (await getCollection('blog')).filter((post) => !post.data.draft);
  const urls = new Set([
    'https://xiranya.cn/myblogs/',
    ...posts.map((post) => `https://xiranya.cn/myblogs/blog/${post.id.split('/').map(encodeURIComponent).join('/')}/`),
    ...posts.map((post) => `https://xiranya.cn/myblogs/category/${encodeURIComponent(post.data.category)}/`),
    ...posts.flatMap((post) => post.data.tags.map((tag) => `https://xiranya.cn/myblogs/tag/${encodeURIComponent(tag)}/`)),
  ]);
  const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...urls].map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
