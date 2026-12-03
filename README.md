# Portfolio

My personal site: work history and projects, with a live demo of the main one.

**Live:** https://punyajain312.github.io/Portfolio/

It is one static page built with React, Vite and Tailwind CSS. Everything the page says lives in [`src/content.js`](src/content.js), so updating the site means editing that one file.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # output in dist/
```

## Deploy

The site is served by GitHub Pages from the `gh-pages` branch, which holds the contents of `dist/`:

```bash
npm run build
git worktree add /tmp/portfolio-pages gh-pages
cp -R dist/. /tmp/portfolio-pages/
git -C /tmp/portfolio-pages add -A
git -C /tmp/portfolio-pages commit -m "Deploy"
git -C /tmp/portfolio-pages push origin gh-pages
git worktree remove /tmp/portfolio-pages
```

Asset paths in the build are relative, so the same build also works at a domain root.
