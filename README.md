# Live Markdown Viewer

A simple and minimal live Markdown viewer built with plain HTML, CSS, and JavaScript.

It gives you a split-screen layout:

- Left side for typing or pasting Markdown
- Right side for a live rendered preview
- A draggable divider between both panes so you can resize them however you like

## Preview

The app is designed to feel lightweight and distraction-free while still looking polished:

- Clean side-by-side layout
- Warm minimal styling
- Live preview as you type
- Keyboard-accessible resize handle
- Responsive layout for smaller screens

## Project Files

- [index.html](/d:/MARKDOWN/index.html:1) sets up the page structure
- [styles.css](/d:/MARKDOWN/styles.css:1) handles the layout and visual design
- [script.js](/d:/MARKDOWN/script.js:1) handles Markdown rendering and pane resizing

## How To Run

No installation is needed.

1. Open [index.html](/d:/MARKDOWN/index.html:1) in your browser.

That’s it. Since everything is local, it works as a small standalone viewer.

## Features

- Live Markdown preview
- Resizable split layout
- Offline-friendly
- No frameworks
- No build step
- No external dependencies

## Supported Markdown

This version supports a lightweight set of Markdown features:

- Headings
- Paragraphs
- Bold text
- Italic text
- Inline code
- Fenced code blocks
- Blockquotes
- Ordered lists
- Unordered lists
- Links

## How Resizing Works

The resize logic is handled in [script.js](/d:/MARKDOWN/script.js:136).

- Drag the center divider left or right to resize the panes
- Minimum widths are enforced so neither side collapses too far
- Arrow keys also work when the divider is focused

## Notes

- On smaller screens, the layout stacks vertically instead of staying side by side
- The Markdown parser is intentionally simple and local to keep the project dependency-free
- This is a minimal viewer, not a full CommonMark-complete editor

## Future Ideas

- File import and export
- Dark mode
- Toolbar buttons for common Markdown snippets
- Better Markdown coverage
- Save draft in local storage
