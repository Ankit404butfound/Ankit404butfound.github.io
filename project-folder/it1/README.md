# The History Archive

A lightweight, data-driven biography archive built with plain HTML, CSS and JavaScript. The content and presentation are separate: JSON contains only biography data; the frontend owns all layout and styling.

## Run locally

Because the pages fetch JSON files, serve the project over HTTP rather than opening `index.html` directly.

With Python:

```bash
cd history-archive
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add a biography

1. Add a short card entry to `data/index.json`.
2. Create `data/biographies/<id>.json` with `title`, `images`, `videos`, and `content`.
3. Put image/video files under `images/<id>/` and `videos/<id>/`.
4. Use root-relative paths such as `/images/<id>/image1.webp` in the JSON.

## Biography JSON format

```json
{
  "title": "Biography title",
  "images": ["/images/example/image1.webp"],
  "videos": ["/videos/example/video1.mp4"],
  "content": "First paragraph.\n\nSecond paragraph."
}
```

Images and videos are optional arrays. Paragraphs are separated by a blank line (`\\n\\n`). The biography page automatically renders the title, media and paragraphs.
