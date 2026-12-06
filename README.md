# Expense AI

Landing page and front-end prototype for an AI-powered expense tracker. The product idea: import card transactions, auto-categorize them, and show clear spending insights.

> **Status:** front-end prototype. The auth forms validate input and simulate sign-in; there is no backend or real data connection yet.

## Features
- Animated landing page: hero, how it works, interactive "Try it" preview, AI insights and trust/security sections
- Spending breakdown donut chart built in pure SVG, with month-over-month insight cards
- Login and sign-up modal with client-side validation (email format, 8+ character passwords) and a Google sign-in button
- Light/dark theme and smooth scrolling

## Tech stack
- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS
- Framer Motion for animations, Lenis for smooth scrolling
- next-themes, lucide-react, Recharts

## Project structure
```
app/                 layout, page, global styles
components/
  sections/          Hero, HowItWorks, TryNow, AIInsights, TrustSecurity, FooterCTA
  auth/              AuthModal, LoginForm, SignupForm, OAuthButton
  layout/            Navbar, SmoothScroll
  ui/                CardStack, FloatingCard, InsightLinks
```

## Run locally
```bash
npm install
npm run dev
```
Then open http://localhost:3000.

## Next steps
- Real authentication (OAuth + hashed passwords) and a backend API
- CSV / bank-statement import and automatic categorization
- Persisted insights per user
