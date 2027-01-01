import intro from '../data/llms-intro.md?raw';
import { getPosts, postPath } from '../lib/posts';
import { SITE_URL } from '../lib/site';

// The summary lives in src/data/llms-intro.md. Published posts are added on every build.
export async function GET() {
  const posts = await getPosts();
  const list = posts.map(({ data }, i) => `- [${data.title}](${SITE_URL}${postPath(posts[i])}): ${data.description}`);
  const blog = list.length ? `\n## Blog posts\n\n${list.join('\n')}\n` : '';
  return new Response(`${intro.trimEnd()}\n${blog}`);
}
