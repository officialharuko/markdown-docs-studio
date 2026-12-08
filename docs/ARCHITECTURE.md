# Markdown Docs Studio Architecture

- `renderMarkdown(md)` escapes raw HTML first to prevent XSS, converts fenced code blocks, headings (`#`, `##`, `###`), bullet lists, bold text, and inline code spans.
- Edits autosave to `localStorage` under `markdown_docs_studio_v1`.
