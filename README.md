# Pentara3D

A premium multi-page 3D design website built with React, Three.js, and Vite.

## Files

- `src/main.jsx` — React app entry and shared navigation
- `src/pages/Studio.jsx` — Home, Products, Our Work, and Contact pages
- `src/studio.css` — responsive site styling
- `src/components/3d/HeroScene.jsx` — interactive Three.js hero scene
- `public/logo.svg`, `public/living.jpg`, `public/gaming.jpg`, `public/toys.jpg`, `public/industry.jpg` — site assets

## Deploy Options

### Option 1: GitHub Pages
1. Create a new GitHub repository.
2. In this folder, initialize Git and push the files:
   ```powershell
   git init
   git add .
   git commit -m "Initial Pentara3D site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the GitHub repository settings, enable Pages from the `main` branch and the `/` root.
4. Your site will be published at `https://<your-username>.github.io/<repo-name>/`.

### Option 2: Netlify or Vercel
1. Create an account on https://netlify.com or https://vercel.com.
2. Connect your GitHub repository or drag-and-drop the project folder.
3. Use the default settings for a static site.
4. Your site will be available immediately on a generated subdomain.

### Option 3: Manual web host upload
1. Choose a web host that supports static sites.
2. Upload `index.html`, `style.css`, `script.js`, and the image files.
3. Ensure all files remain in the same folder structure.
4. Open the published URL in your browser.

## Contact form

The contact form opens an email draft addressed to `pentara3d@gmail.com`.

## Notes

- If you want, I can also help initialize the repository and create the GitHub Pages deployment files.
