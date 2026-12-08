# Markdown Docs Studio

A clean **HTML5 + CSS3 + JavaScript + Vite** split-pane Markdown documentation editor with live HTML preview, formatting shortcuts, word count, `localStorage` autosave, and `.md` export.

## Screenshot & UI Walkthrough

![Markdown Docs Studio Screenshot](./docs/screenshot.png)

- **Formatting Toolbar & Word Counter**: Insert headings (`H1`), **bold**, inline `code`, and bullet lists with one click, track live word/character counts, or download the document via **Export .md**.
- **Split-Pane Editor & Preview**: Write Markdown on the left with automatic `localStorage` persistence while viewing rendered headings, lists, and fenced code snippets side-by-side on the right.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Markup & Styling | HTML5 + CSS3 Responsive Split Grid |
| Logic | Vanilla JavaScript ES Modules + `localStorage` |
| Build Tool | Vite 6 |

## Getting Started

```bash
npm install
npm run dev
```

## Documentation

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for parser and autosave details.
