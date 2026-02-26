# Vishwleeta Consultancy Services — React Website

A modern, multi-page React website built with Vite and React Router.

## 📁 Project Structure

```
vishwleeta-website/
├── public/
│   └── logo.jpg              ← Favicon / public logo
├── src/
│   ├── assets/
│   │   └── logo.jpg          ← Company logo
│   ├── components/
│   │   ├── Navbar.jsx        ← Fixed navigation with active links
│   │   ├── Navbar.css
│   │   ├── Footer.jsx        ← Site footer
│   │   └── Footer.css
│   ├── hooks/
│   │   └── useReveal.js      ← Scroll animation hook
│   ├── pages/
│   │   ├── Home.jsx          ← Landing page
│   │   ├── About.jsx         ← About Us
│   │   ├── Services.jsx      ← Our Services (expandable cards)
│   │   ├── Testimonials.jsx  ← Client testimonials (filterable)
│   │   ├── Customers.jsx     ← Our esteemed clients
│   │   └── Contact.jsx       ← Contact form with validation
│   ├── styles/
│   │   └── global.css        ← Shared styles & CSS variables
│   ├── App.jsx               ← Router & page layout
│   └── main.jsx              ← Entry point
├── index.html
├── vite.config.js
└── package.json
```

## 🚀 Quick Start (Local Development)

### Step 1 — Install Node.js
Download from: https://nodejs.org (LTS version recommended)

### Step 2 — Install dependencies
```bash
cd vishwleeta-website
npm install
```

### Step 3 — Run locally
```bash
npm run dev
```
Open: http://localhost:5173

### Step 4 — Build for production
```bash
npm run build
```
This creates a `dist/` folder ready for deployment.

## 🌐 Deploy to Netlify (FREE — Recommended)

### Option A — Drag & Drop (easiest)
1. Run `npm run build`
2. Go to: https://netlify.com → Log in
3. Drag the `dist/` folder onto Netlify dashboard
4. ✅ Live in 30 seconds!

### Option B — GitHub Auto-Deploy
1. Push this project to GitHub
2. Netlify → New Site → Import from GitHub → Select repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. ✅ Auto-deploys on every push!

**Important for React Router on Netlify:**
Create a file `public/_redirects` with:
```
/*    /index.html   200
```

## ✏️ Customization

### Update company details:
- **Phone/Email/Address** → `src/pages/Contact.jsx`
- **Social media links** → `src/components/Footer.jsx` and `Contact.jsx`
- **Logo** → Replace `src/assets/logo.jpg`
- **Client names** → `src/pages/Customers.jsx`
- **Testimonials** → `src/pages/Testimonials.jsx`
- **Services** → `src/pages/Services.jsx`
- **Brand colors** → `src/styles/global.css` (`:root` variables)

## 🎨 Color Palette
- Red: `#D72B2B`
- Orange: `#F5A200`
- Green: `#1A6B3C`
- Background: `#0C0C0C`

## 📦 Tech Stack
- React 18
- React Router DOM 6
- Vite 5
- Font Awesome 6 (icons)
- Google Fonts (Playfair Display + DM Sans)
