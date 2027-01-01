# rhomuel.com

The [rhomuel.com](https://rhomuel.com) site, built with [Astro](https://astro.build) and served by GitHub Pages. Pushing to `main` builds and deploys it.

## Write a post

1. Copy `src/content/blog/example-post.md` to a new file in the same folder. `.md` and `.mdx` both work.
2. Fill in the fields at the top and write the post. Images go in `src/content/blog/images/`.
3. Set `draft: false` and push to `main`. The post goes live at `/blog/<slug>/`.

The blog index, tag pages, sitemap, RSS feed and `llms.txt` update by themselves.

## Run it on your computer

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # preview with live reload, drafts included
npm run build    # the real build, drafts left out
```

## Where things are

| Path | What |
|---|---|
| `src/pages/` | `/`, `/web3`, `/links`, the blog pages, `rss.xml` and `llms.txt` |
| `src/layouts/PostLayout.astro` | The post page and its structured data |
| `src/components/BaseHead.astro` | Canonical, description and share tags |
| `src/data/llms-intro.md` | The summary at the top of `llms.txt` |
| `public/` | Files copied as they are: images, PDFs, `robots.txt`, `CNAME`, the two tips pages and the legal pages |
| `public/assets/og-default.jpg` | Default share image, 1200x630. Used as soon as the file exists |
