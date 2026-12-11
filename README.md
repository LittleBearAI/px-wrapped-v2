# PX Wrapped 2026

A responsive year-in-review site for the Product Experience team, with photo galleries, polls, team honors, and a lightbox viewer.

## Run locally

This is a static site with no build step or dependencies. From the repository root, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

The GitHub Actions workflow in `.github/workflows/pages.yml` deploys the site to GitHub Pages when changes are pushed to `main`. Before the first deployment, enable Pages in **Settings → Pages** and select **GitHub Actions** as the build and deployment source. The workflow skips deployment until Pages is enabled.
