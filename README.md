# Tech Notes | Deepak Pun

A fast, minimal static Markdown knowledge base documenting my cloud architecture experiments, DevOps capstones, homelab setups, and troubleshooting logs.

🌐 **Live Site:** [https://notes.deepakpun.com](https://notes.deepakpun.com)  
🏠 **Main Portfolio:** [deepakpun.com](https://deepakpun.com)  
🧪 **DevOps Sandbox (SnipScale):** [https://labs.deepakpun.com](https://labs.deepakpun.com)

## ✨ Features

- **Bilingual i18n Routing:** Supports technical notes in both **English (`/notes/en/`)** and **Nepali (`/notes/ne/`)**.
- **Type-Safe Content Collections:** Powered by Astro Content Collections with Zod schema validation for Markdown frontmatter.
- **Zero-JS Static Performance:** Fast, minimal layout with 100/100 Lighthouse performance, canonical URLs, RSS feed, and automatic sitemap generation.
- **Automated CI/CD:** Deployed automatically via **Vercel** on every push to `main`.

## 🛠 Tech Stack

- **Framework:** [Astro](https://astro.build)
- **Content:** Markdown & Astro Content Collections
- **Hosting & CI/CD:** Vercel + GitHub
- **DNS & Routing:** AWS Route 53

## 📂 Project Structure

```text
├── public/                 # Static assets and favicons
├── src/
│   ├── assets/             # Optimized images referenced in notes
│   ├── components/         # Reusable Astro UI components
│   ├── content/            # Bilingual Markdown collections (en / ne)
│   ├── layouts/            # Page and note layouts
│   └── pages/              # File-based and i18n dynamic routes
├── astro.config.mjs        # Astro & i18n configuration
└── package.json
```

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Start local dev server at localhost:4321
npm run dev

# Build production site to ./dist/
npm run build
```

## 📝 License & Credit

Base theme inspired by [Bear Blog](https://github.com/HermanMartinus/bearblog/). Content © 2026 Deepak Pun.
