# 🇵🇰 Explore Pakistan — Travel & Tourism Website

A modern, full-stack travel website built with Next.js 14, TypeScript, and Tailwind CSS, showcasing Pakistan's most breathtaking destinations.

**Live Demo:** [your-vercel-url.vercel.app]

---

## 📋 Project Overview

Explore Pakistan is an AI-powered travel guide website that helps travelers discover and plan trips to Pakistan. The website features detailed destination guides, a travel blog, and an intelligent AI chatbot powered by Anthropic Claude.

## ✨ Features

- **6 Beautiful Pages** — Homepage, Destinations, Destination Detail, About, Blog, Contact
- **AI Travel Chatbot** — Powered by Anthropic Claude for instant travel guidance
- **Filterable Destinations** — Browse by category (Mountains, Heritage, Adventure, Nature)
- **Responsive Design** — Perfect on mobile, tablet, and desktop
- **Fast Performance** — Optimized images via Next.js Image component
- **Professional UI** — Pakistan-themed design with green & gold color palette

## 🛠️ Technology Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| AI Chatbot | Anthropic Claude (claude-haiku) |
| Deployment | Vercel |
| Images | Unsplash (via Next.js Image) |

## 📁 Project Structure

```
explore-pakistan/
├── .spec/                    # Spec-Kit Plus documentation
│   ├── constitution.md
│   ├── plan.md
│   └── tasks/                # 8 task files
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── not-found.tsx         # 404 page
│   ├── about/page.tsx        # About page
│   ├── blog/page.tsx         # Blog listing
│   ├── contact/page.tsx      # Contact form
│   ├── destinations/
│   │   ├── page.tsx          # All destinations
│   │   └── [slug]/page.tsx   # Individual destination
│   └── api/chat/route.ts     # AI chatbot API
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ChatWidget.tsx        # Floating AI chat
│   └── DestinationCard.tsx
├── lib/
│   ├── data.ts               # Destinations & blog data
│   └── utils.ts
├── next.config.js
├── tailwind.config.js
└── package.json
```

## 🚀 Getting Started (Run Locally)

### Prerequisites
- Node.js 18 or later
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/explore-pakistan.git
   cd explore-pakistan
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Then open `.env.local` and add your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=your_actual_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:** [http://localhost:3000](http://localhost:3000)

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | Optional | Powers the AI travel guide chatbot. Get from [console.anthropic.com](https://console.anthropic.com) |

> **Note:** The website works without the API key. The chatbot will show a fallback message instead.

## 🌐 Deployment on Vercel

1. Push your code to GitHub (public repository)
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add environment variable: `ANTHROPIC_API_KEY`
4. Click Deploy — done!

## 📸 Screenshots

*[Add screenshots of your deployed website here]*

## 👥 Team Members

- Member 1: [Your Name]
- Member 2: [Partner's Name]

## 📚 Resources Used

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Anthropic Claude API](https://docs.anthropic.com)
- [Lucide Icons](https://lucide.dev)
- [Unsplash](https://unsplash.com) — Photography

---

*Built with ❤️ for Pakistan — AI Tools Project, May 2026*
