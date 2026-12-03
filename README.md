# Paperly

A private, browser-based workspace for turning screenshots and photos into PDFs and organizing existing PDFs. Built with vanilla JavaScript, PDF.js and pdf-lib. No backend, API keys, accounts or storage service required.

## Features

- Import JPG, PNG, WebP, GIF (first frame), BMP and PDF files; paste screenshots.
- A3, A4, A5, US Letter, Legal, square and custom page sizes (25–1000 mm).
- Portrait/landscape per page, margins and an apply-to-all option.
- One, two, four or six photos per page, plus free positioning and resizing.
- Drag photos to a chosen page or move selected items between pages; natural filename sorting and automatic arrangement.
- Add, duplicate, reorder and delete pages; rotate individual photos and imported PDF content.
- Select existing PDF text on the page or from a searchable list and replace or erase it. Restore originals, change fonts/colors and undo edits.
- Add movable/resizable text, highlights and visual cover areas.
- Undo/redo for document edits, optional page numbering and selected-page export.
- Custom PDF filenames and three image-quality levels.
- Responsive layout and local processing: documents are not uploaded to a server.

## Run locally

Use Node.js 22 or newer (Node 24 recommended).

```bash
npm ci
npm run dev
```

Open http://localhost:5173. For another port: `npm run dev -- --port 4173`.

```bash
npm test
npm run build
```

The production site is generated in `dist/`. Serve it using an HTTP server; opening the HTML as a local `file://` URL will not load JavaScript modules correctly.

## Deploy to Vercel

Import this GitHub repository. `vercel.json` configures the build as `npm run build` and output directory as `dist`. No environment variables are needed. Changes to the connected production branch can deploy automatically through Vercel's Git integration.

## How PDF editing works

PDF.js renders imported pages. You can change page sizes and order, add/remove pages, and place text, highlights or white cover areas over existing content. Photo frames can be resized and moved independently. Changing a photo layout automatically moves overflow to new pages rather than dropping photos.

**Existing text editing is visual replacement:** PDF.js extracts selectable text runs, which you can click and change. The original run is covered with a sampled solid background and the replacement is drawn in the same box. Longer text is fitted to the box, without paragraph reflow. Fonts may differ, and patterned backgrounds may need manual cleanup. Scans, outlined text and image-only pages do not contain editable text; OCR is not included. Vertical writing is not currently supported. All exported pages are flattened images. Searchable text, hyperlinks, interactive forms, bookmarks and digital signatures are not retained. Cover areas are visual overlays and are not a certified secure-redaction feature. Password-protected documents are not supported.

Files and edits live in browser memory only. Reloading or closing the tab clears the workspace; download before leaving. There is no arbitrary file-size promise: memory and canvas limits vary by device. Exports cap the longest page edge at 4500 pixels. Photo-quality controls affect resolution and JPEG compression; they do not guarantee a particular output size. Transparency is composited onto white. Browser-supported fonts handle added text, including non-Latin text, but text wrapping can differ slightly from the preview.

## Project structure

- `public/index.html`, `style.css`: responsive studio interface
- `public/app.js`: file import, page interactions and PDF export
- `public/model.js`: layout, geometry and validation functions
- `public/pdf-text.js`: text-run geometry and visual replacement rendering
- `scripts/build.mjs`: copies application and locally hosted PDF libraries
- `scripts/dev.mjs`: local development server
- `tests/model.test.mjs`: layout, range and filename checks
- `vercel.json`: hosting configuration

PDF libraries, workers, fonts, CMaps and WebAssembly resources are served from this site's own origin. There is no analytics or document-upload endpoint. Third-party dependencies retain their respective licenses.
