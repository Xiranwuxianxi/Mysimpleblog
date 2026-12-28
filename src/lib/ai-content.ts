import { getCollection } from 'astro:content';

export async function publicPosts() {
  return (await getCollection('blog')).filter((post) => !post.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const postUrl = (id: string) =>
  `https://xiranya.cn/myblogs/blog/${id.split('/').map(encodeURIComponent).join('/')}/`;
