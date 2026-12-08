# df4l.github.io

Project showcases, served by GitHub Pages. Plain HTML and CSS, no build step.

```
index.html                 home: list of projects
assets/css/style.css       shared styles
assets/js/site.js          scroll reveal + live GitHub numbers (data-gh="owner/repo:field")
projects/<name>/index.html one page per project (may add its own theme CSS)
```

Preview locally: `python3 -m http.server` then open http://localhost:8000.

To add a project: copy `projects/fnvvr/` as a starting point and add a card to `index.html`.
