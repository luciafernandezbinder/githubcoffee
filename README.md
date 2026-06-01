# Coastal Brew Coffee

A two-page beach coffee shop website built with React and Vite.

## Pages

- **Home** — Full-screen video background with a call-to-action button
- **Gallery** — AI-generated coffee visuals, founder bio, and Our Story section

## Media files

Add these files to the `public/` folder before running or deploying:

| File | Used on |
|---|---|
| `is451video.mp4` | Home page background video |
| `coffee1.png` | Gallery — iced latte |
| `coffee2.png` | Gallery — founder photo |
| `coffee3.png` | Gallery — drink variety |

## Run locally

```bash
cp package.github.json package.json
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages** in your repo.
3. Under **Source**, choose **GitHub Actions**.
4. Push any commit to `main` — the site will build and deploy automatically.
5. Your live URL will be: `https://<your-username>.github.io/<your-repo-name>/`

> The workflow file is at `.github/workflows/deploy.yml` and handles everything automatically.

## Build for production manually

```bash
cp package.github.json package.json
npm install
npm run build
```

Output goes to the `dist/` folder, ready for any static host.
