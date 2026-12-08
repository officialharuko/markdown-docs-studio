const STORAGE_KEY = "markdown_docs_studio_v1";

const SAMPLE_MD = `# Hardware Lab Documentation

Quickly draft **README.md** files, wiring notes, and firmware changelogs with live preview.

## Key Features

- Split-pane live Markdown rendering
- Persistent \`localStorage\` draft saving
- One-click \`.md\` file export

## Sample Wiring Snippet

\`\`\`cpp
#define PIN_SDA 21
#define PIN_SCL 22
\`\`\`
`;

const editor = document.getElementById("editor");
const preview = document.getElementById("preview");
const statsBar = document.getElementById("statsBar");
const exportMdBtn = document.getElementById("exportMdBtn");

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderMarkdown(md) {
  const escaped = escapeHtml(md);
  const withCodeBlocks = escaped.replace(/```(\w*)\n([\s\S]*?)```/g, (_, _lang, code) => `<pre><code>${code}</code></pre>`);
  const lines = withCodeBlocks.split("\n");
  const html = [];
  let inList = false;

  for (const line of lines) {
    if (line.startsWith("### ")) {
      if (inList) { html.push("</ul>"); inList = false; }
      html.push(`<h3>${line.slice(4)}</h3>`);
    } else if (line.startsWith("## ")) {
      if (inList) { html.push("</ul>"); inList = false; }
      html.push(`<h2>${line.slice(3)}</h2>`);
    } else if (line.startsWith("# ")) {
      if (inList) { html.push("</ul>"); inList = false; }
      html.push(`<h1>${line.slice(2)}</h1>`);
    } else if (line.startsWith("- ")) {
      if (!inList) { html.push("<ul>"); inList = true; }
      html.push(`<li>${line.slice(2)}</li>`);
    } else {
      if (inList) { html.push("</ul>"); inList = false; }
      if (line.trim()) html.push(`<p>${line}</p>`);
    }
  }
  if (inList) html.push("</ul>");

  return html
    .join("\n")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function update() {
  const text = editor.value;
  localStorage.setItem(STORAGE_KEY, text);
  preview.innerHTML = renderMarkdown(text);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  statsBar.textContent = `${words} words · ${text.length} chars`;
}

document.querySelectorAll("[data-insert]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const snippet = btn.dataset.insert;
    const pos = editor.selectionStart;
    editor.value = `${editor.value.slice(0, pos)}${snippet}${editor.value.slice(editor.selectionEnd)}`;
    editor.focus();
    update();
  });
});

exportMdBtn.addEventListener("click", () => {
  const blob = new Blob([editor.value], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "README.md";
  a.click();
  URL.revokeObjectURL(url);
});

editor.value = localStorage.getItem(STORAGE_KEY) || SAMPLE_MD;
editor.addEventListener("input", update);
update();
