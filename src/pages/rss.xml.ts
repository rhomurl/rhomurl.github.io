import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postPath } from '../lib/posts';
import { SITE_NAME, SITE_URL } from '../lib/site';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${SITE_NAME} Blog`,
    description: 'Articles by Rhomuel Brian Macahilig (RHOMURL) on AI automation and community operations.',
    site: context.site ?? SITE_URL,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postPath(post),
      categories: post.data.tags,
    })),
    customData: '<language>en</language>',
  });
}
