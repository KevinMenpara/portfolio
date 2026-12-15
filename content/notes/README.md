# Notes

Each note is a Markdown file in this folder (this README is ignored). The file
name becomes the address: `building-ocos.md` → `/notes/building-ocos/`.

Start the file with this header, then write in Markdown:

```markdown
---
title: What I learned building an LLM error-resolving system
date: 2026-12-20
summary: One or two sentences shown in the list of notes and in link previews.
---

Your note starts here. Use ## for headings, `code`, fenced code blocks,
lists, links and images as usual.
```

The easiest way to add or edit a note is the CMS at https://kevinmenpara.com/admin/
(it writes this same format). The header is YAML, so quote values when in doubt.

- **Draft:** add `draft: true` to keep a note off the site while you write it.
- **Scheduled:** a note with a future `date` stays off the site until that date
  (India time). The site rebuilds every morning (06:05 IST, 07:35 at the latest), so it goes live then.
- **Preview:** drafts and scheduled notes are built at `/notes/preview/<file-name>/`,
  unlisted and marked noindex, so you can check them before they go live. The
  Markdown is in this public repository, so a preview is not a secret.

The Notes page, the header link and the "Like to read?" route appear as soon as
the first published note exists.
