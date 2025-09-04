# Amroha Rugs - React Demo (Vite)

This is a minimal Vite + React demo project prepared for Netlify deployment. The provided product image (20200114_142414.jpg) is placed in the `public/` folder and displayed on the product page.

## Quick local steps
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run locally:
   ```bash
   npm run dev
   ```
   Open http://localhost:5173

3. Build for production:
   ```bash
   npm run build
   ```
   The production-ready files will be in `dist/`.

## Deploy to Netlify (step-by-step)
Option A (recommended): **Deploy from GitHub**
1. Create a GitHub repository and push this project.
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Amroha Rugs demo"
   git branch -M main
   git remote add origin https://github.com/<your-username>/amroha-rugs-site.git
   git push -u origin main
   ```
2. Go to Netlify → Sites → New site → Import from Git → Connect your GitHub repo.
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy — Netlify will build and publish; you'll get a site URL.
6. For future updates: edit code, commit & push — Netlify will auto rebuild.

Option B: **Manual (without GitHub)**
1. Run `npm run build` locally.
2. Zip the `dist/` folder and drag & drop to Netlify Sites → Add new site → Deploy manually.

## How to change crop area in the image
- Open `src/App.jsx` and look for the `img` with class `crop-img`.
- You can change the visible area by adjusting `object-position`:
  ```jsx
  <img src="/20200114_142414.jpg" alt="Amroha Rug" className="crop-img" style={ objectPosition: '20% 10%' } />
  ```
- Or change it via CSS:
  ```css
  .crop-img { object-position: 20% 10%; }
  ```
- `object-fit: cover` preserves aspect ratio and fills the container; `object-position` accepts values like `center`, `top`, `left`, or percentages `20% 10%`.
