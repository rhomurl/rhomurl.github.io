---
# Copy this file, rename it to your slug, fill it in, and set draft to false to publish.
# Required: title, description (up to 155 characters), pubDate, slug.
title: "Example post: how is a post on this blog put together?"
description: "A draft that shows every frontmatter field and the structure each post should follow. It never publishes."
pubDate: 2027-01-01
slug: example-post

# Optional. Delete what you do not need.
author: Rhomuel Brian Macahilig # this is the default
updatedDate: 2027-01-02
tags: ["Example", "Writing"]
heroImage: # also the share image, at least 1200x630
  src: ./images/example-post.jpg
  alt: "Red Beanz cartoon character holding a metal Azuki case"
faq: # shown at the end of the post and added to the FAQ data
  - question: "Do I need to add the FAQ to the page myself?"
    answer: "No. The questions and answers listed here are printed at the end of the post."
  - question: "How do I publish a post?"
    answer: "Set draft to false, or delete the draft line, then push to main."
draft: true
---

Start with the answer. This first paragraph sits right under the title and should answer the question in the title by itself, in two or three plain sentences, because this is the part search engines and AI assistants quote.

## What goes in each section?

Phrase the heading as a question someone would type. Answer it in the first sentence, then add the detail.

- One idea per section.
- Use `##` for sections and `###` inside them. Never use `#`, because the title is already the H1.
- Link to your other pages where it helps, like the [homepage](/).

## How do I write the steps?

Keep each step to one action.

1. Copy `example-post.md` and rename the copy.
2. Fill in the fields at the top.
3. Write the answer, then the sections.
4. Set `draft: false` and push.

## How do I add an image?

Put the file in `src/content/blog/images/` and describe what it shows. It is resized and lazy loaded for you.

![Red Beanz cartoon character holding a metal Azuki case](./images/example-post.jpg)
