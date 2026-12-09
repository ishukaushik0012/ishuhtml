# Ishu Kaushik — Personal Portfolio Website

A bold, dark-mode personal static website built for **Ishu Kaushik** (**MBA-HR @ Bennett University** | **BCA @ SRM University, Sonepat**), ready to host on **GitHub Pages**.

## What’s Included
- `index.html` — Complete page with a floating **left-margin IG photo rail**, dark ambient background, 4-stage Education cards with school/university logos, HR + Tech toolkit, filterable work/case studies, highlights, and contact section (`ishukaushik0012@gmail.com`).
- `styles.css` — Bold dark-first glassmorphic design with electric violet & cyan accents (plus optional light-mode toggle).
- `script.js` — Theme switcher, live local IG photo previewer, project filtering (`All`, `HR & People`, `Tech & Analytics`), copy-email button, and contact form handling.
- `assets/hero-bg.svg` & `assets/ig-profile.svg` — Custom vector background and IG portrait placeholder.

## Adding Your Real Instagram Photo Permanently
1. Save your photo as `assets/my-ig-photo.jpg` inside the `assets/` folder.
2. In `index.html`, replace `assets/ig-profile.svg` (on both `#ig-avatar-img` and `#hero-avatar-img`) with `assets/my-ig-photo.jpg`.
3. Update the Instagram, LinkedIn, and GitHub profile URLs in `index.html` with your real handles.

*(You can also click **Preview Photo** directly on the left-margin IG card in your browser to test how any photo looks before committing it!)*

## Deploy to GitHub Pages
```bash
git init
git add .
git commit -m "Launch personal portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
git push -u origin main
```
Then open **Settings → Pages → Build and deployment**, choose **Deploy from a branch** (`main` / `/ (root)`), and save.
