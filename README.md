# ppgs8903 Hub

Personal hub: projects, blog, and videos in one place.
Live: https://ppgs8903.github.io/hub/

Built on the podx-seo base: pure static HTML, no framework, Tailwind CDN
with the Podxero Enterprise GEO design tokens (see DESIGN.md).
GitHub Pages deploys via Actions.

- `tools/build_site.py` — generates `site/` from `tools/data.json`
- `src/assets/` — project images
- `site/` — build output, do not hand-edit

```bash
python3 tools/build_site.py
cd site && python3 -m http.server 8899
```
