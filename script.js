const input = document.getElementById("markdown-input");
const preview = document.getElementById("preview");
const divider = document.getElementById("divider");
const appShell = document.querySelector(".app-shell");

const MIN_PANE_WIDTH = 240;

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function parseInline(text) {
  const escaped = escapeHtml(text);

  return escaped
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let inCodeBlock = false;
  let codeLines = [];
  let listType = null;
  let paragraphLines = [];

  function closeParagraph() {
    if (!paragraphLines.length) {
      return;
    }

    html.push(`<p>${parseInline(paragraphLines.join(" "))}</p>`);
    paragraphLines = [];
  }

  function closeList() {
    if (!listType) {
      return;
    }

    html.push(`</${listType}>`);
    listType = null;
  }

  function closeCodeBlock() {
    if (!inCodeBlock) {
      return;
    }

    html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
    inCodeBlock = false;
    codeLines = [];
  }

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      closeParagraph();
      closeList();

      if (inCodeBlock) {
        closeCodeBlock();
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    const trimmed = line.trim();

    if (!trimmed) {
      closeParagraph();
      closeList();
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      closeParagraph();
      closeList();
      const level = headingMatch[1].length;
      html.push(`<h${level}>${parseInline(headingMatch[2])}</h${level}>`);
      continue;
    }

    const blockquoteMatch = trimmed.match(/^>\s?(.*)$/);
    if (blockquoteMatch) {
      closeParagraph();
      closeList();
      html.push(`<blockquote><p>${parseInline(blockquoteMatch[1])}</p></blockquote>`);
      continue;
    }

    const orderedMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    const unorderedMatch = trimmed.match(/^[-*]\s+(.*)$/);

    if (orderedMatch || unorderedMatch) {
      closeParagraph();
      const nextListType = orderedMatch ? "ol" : "ul";
      const content = orderedMatch ? orderedMatch[1] : unorderedMatch[1];

      if (listType !== nextListType) {
        closeList();
        listType = nextListType;
        html.push(`<${listType}>`);
      }

      html.push(`<li>${parseInline(content)}</li>`);
      continue;
    }

    paragraphLines.push(trimmed);
  }

  closeParagraph();
  closeList();
  closeCodeBlock();

  return html.join("");
}

function renderMarkdown() {
  preview.innerHTML = markdownToHtml(input.value);
}

function clampEditorWidth(nextWidth) {
  const containerWidth = appShell.getBoundingClientRect().width;
  const dividerWidth = divider.getBoundingClientRect().width;
  const maxWidth = containerWidth - dividerWidth - MIN_PANE_WIDTH;

  return Math.min(Math.max(nextWidth, MIN_PANE_WIDTH), maxWidth);
}

function setEditorWidth(nextWidth) {
  const width = clampEditorWidth(nextWidth);
  appShell.style.gridTemplateColumns = `${width}px 14px minmax(${MIN_PANE_WIDTH}px, 1fr)`;
}

function startResize(startEvent) {
  const startX = startEvent.clientX;
  const editorPane = document.querySelector(".editor-pane");
  const startWidth = editorPane.getBoundingClientRect().width;

  document.body.classList.add("is-resizing");

  function onPointerMove(moveEvent) {
    const delta = moveEvent.clientX - startX;
    setEditorWidth(startWidth + delta);
  }

  function stopResize() {
    document.body.classList.remove("is-resizing");
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", stopResize);
  }

  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", stopResize);
}

divider.addEventListener("pointerdown", startResize);

divider.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
    return;
  }

  const editorPane = document.querySelector(".editor-pane");
  const currentWidth = editorPane.getBoundingClientRect().width;
  const delta = event.key === "ArrowLeft" ? -24 : 24;
  setEditorWidth(currentWidth + delta);
  event.preventDefault();
});

input.addEventListener("input", renderMarkdown);

window.addEventListener("resize", () => {
  const editorPane = document.querySelector(".editor-pane");
  setEditorWidth(editorPane.getBoundingClientRect().width);
});

renderMarkdown();
