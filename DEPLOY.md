# Deployment to Vercel

This refactored portfolio is 100% compatible with Vercel static hosting.

## Prerequisites
- GitHub account
- Vercel account (free tier works)

## Method 1: GitHub Repository (Recommended)

### Step 1: Push to GitHub
```bash
cd "c:\Users\Jesus\Desktop\ProjectMaster\Gabi Portfolio"
git init
git add .
git commit -m "Portfolio refactored for Vercel"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2: Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect the setup
5. Click "Deploy"

## Method 2: Drag & Drop

### Step 1: Build Locally
```bash
cd "c:\Users\Jesus\Desktop\ProjectMaster\Gabi Portfolio"
pnpm install  # or: npm install
pnpm run build  # or: npx tailwindcss -i ./src/input.css -o ./dist/output.css
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Select "Deploy with Vercel CLI" or use the web interface
4. Drag and drop your project folder
5. Vercel will deploy immediately

## Build Command (if needed)
If Vercel asks for a build command:
```
npx tailwindcss -i ./src/input.css -o ./dist/output.css
```

## Output Directory
Leave as root (`./`) - Vercel will serve `index.html` automatically

## Environment Variables
None required - this is a pure static site

## Post-Deployment
Your portfolio will be live at: `https://YOUR_PROJECT.vercel.app`

You can configure a custom domain in Vercel's project settings.

## File Structure on Vercel
```
/
├─ index.html          ← Entry point
├─ /js
│  ├─ lang.js
│  └─ background.js
├─ /dist
│  └─ output.css      ← Generated CSS
```

All files are served statically, no server-side rendering required.
