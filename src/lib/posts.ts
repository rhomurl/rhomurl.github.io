import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Posts, newest first. Drafts show in `npm run dev` only, never in a build. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const postPath = (post: Post) => `/blog/${post.data.slug}/`;

export const tagSlug = (tag: string) =>
  tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const tagPath = (tag: string) => `/blog/tags/${tagSlug(tag)}/`;

/** Up to three posts that share the most tags with this one. */
export function relatedPosts(post: Post, posts: Post[]): Post[] {
  const tags = new Set(post.data.tags.map(tagSlug));
  return posts
    .filter((other) => other.id !== post.id)
    .map((other) => ({ other, shared: other.data.tags.filter((tag) => tags.has(tagSlug(tag))).length }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 3)
    .map(({ other }) => other);
}

// Frontmatter dates have no time, so they are read as UTC. Print them as UTC too.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
