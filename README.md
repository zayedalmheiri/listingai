# ListingAI — Setup & Deployment Guide

AI-powered real estate listing generator for UAE agents.

---

## Project Structure

```
listingai/
├── api/
│   └── generate.js        ← Serverless API (calls Anthropic, keeps key safe)
├── src/
│   ├── pages/
│   │   ├── Landing.jsx    ← Marketing landing page
│   │   ├── Landing.module.css
│   │   ├── Tool.jsx       ← The actual listing generator
│   │   ├── Tool.module.css
│   │   └── Success.jsx    ← Post-payment confirmation page
│   ├── components/
│   │   ├── Paywall.jsx    ← Upgrade modal
│   │   └── Paywall.module.css
│   ├── App.jsx            ← Router
│   ├── main.jsx           ← Entry point
│   └── index.css          ← Global styles
├── index.html
├── vite.config.js
├── vercel.json
├── package.json
└── .env.example
```

---

## Local Development

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env.local
# Edit .env.local and add your Anthropic API key
```

### 3. Run the dev server
```bash
npm run dev
```

Visit http://localhost:5173

---

## Deploy to Vercel (Free)

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/listingai.git
git push -u origin main
```

### Step 2 — Connect to Vercel
1. Go to https://vercel.com and sign up (free)
2. Click "Add New Project"
3. Import your GitHub repo
4. Click Deploy — Vercel auto-detects Vite

### Step 3 — Add your API key
In Vercel dashboard → Settings → Environment Variables:
```
ANTHROPIC_API_KEY = sk-ant-your-key-here
```

### Step 4 — Add your domain
In Vercel → Settings → Domains, add your domain (e.g. listingai.ae)

---

## Set Up Stripe Payments

### Step 1 — Create a Stripe account
Go to https://stripe.com and sign up.

### Step 2 — Create payment links
In Stripe Dashboard → Payment Links:
- Create one for **Pro plan** (AED 109/month recurring)
- Create one for **Agency plan** (AED 349/month recurring)
- Set success URL to: `https://yourdomain.com/success`

### Step 3 — Add links to the Paywall
In `src/components/Paywall.jsx`, replace:
```js
pro: 'https://buy.stripe.com/YOUR_PRO_LINK',
agency: 'https://buy.stripe.com/YOUR_AGENCY_LINK',
```
With your real Stripe payment links.

---

## How the Free Trial Works

- Users get 3 free generations stored in localStorage
- After 3 uses, the Paywall modal appears automatically
- Paying users get redirected to /success after Stripe checkout
- To add real auth (so paid users don't lose access), integrate with Supabase or Clerk

---

## Next Steps to Grow

1. Add user authentication (Supabase is free and easy)
2. Track which users have paid (store in database after Stripe webhook)
3. Add PDF export for Pro users
4. Add bulk generation for Agency users
5. Build outreach — message 20 UAE agents on LinkedIn today
