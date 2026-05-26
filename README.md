# PortfolioAI 🚀

AI-powered portfolio builder for freelancers and creators.
Built with Next.js 14, Tailwind CSS, and Claude AI.

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Add your API key
Open `.env.local` and replace `your_api_key_here` with your Anthropic API key.
Get it from: https://console.anthropic.com

```
ANTHROPIC_API_KEY=sk-ant-...
```

### 3. Run the app
```bash
npm run dev
```

Open http://localhost:3000

---

## Project Structure

```
portfolioai/
├── app/
│   ├── page.jsx              # Landing page
│   ├── create/page.jsx       # Portfolio builder
│   └── api/generate/route.js # Claude AI endpoint
├── components/
│   ├── builder/
│   │   ├── AIForm.jsx        # 4-step input form
│   │   ├── LivePreview.jsx   # Real-time preview
│   │   └── StepWizard.jsx    # Step indicator
│   └── templates/
│       ├── DarkTemplate.jsx
│       ├── MinimalTemplate.jsx
│       └── BoldTemplate.jsx
└── .env.local                # Your API keys
```

---

## Features (MVP)
- ✅ 4-step form wizard
- ✅ Claude AI generates bio, tagline, descriptions
- ✅ 3 premium templates (Dark, Minimal, Bold)
- ✅ Live preview as you type
- ✅ Download as HTML

## Coming Next (Full SaaS)
- Supabase auth (login/signup)
- Save portfolios to database
- Public URL: portfolioai.com/username
- Razorpay payments
- Custom domain support
- Analytics dashboard

---

## Deploy to Vercel
```bash
npm run build
# Push to GitHub → Import in Vercel → Add ANTHROPIC_API_KEY in env vars
```

---

Built by Raj Samani · Powered by Claude AI
