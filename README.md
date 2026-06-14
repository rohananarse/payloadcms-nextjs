# Sampada Engineering — Precision Manufacturing Website

A modern, production-ready Next.js application showcasing Sampada Engineering Works' precision manufacturing capabilities.

## Overview

This website is built with Next.js 14, TypeScript, and Tailwind CSS. It features a comprehensive design system with responsive layouts optimized for aerospace, industrial, and automotive manufacturing sectors.

## Features

- **4 Main Pages**
  - **Home**: Split-screen hero with legacy stats, portfolio grid, process timeline, and contact section
  - **Capabilities**: Precision machinery showcase with in-house toolroom bento grid
  - **Products**: Technical product catalog with specifications and filtering
  - **Contact**: Engineering quote request form with sidebar navigation and facility map

- **Design System**
  - 47 pre-configured color tokens
  - 7 typography scales (display-lg through label-caps)
  - Custom glass panel components with backdrop blur effects
  - Technical grid background patterns
  - Material Symbols Outlined icon integration

- **Responsive Design**
  - Mobile-first approach
  - Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
  - Optimized for all screen sizes

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v3
- **Fonts**: 
  - Hanken Grotesk (display)
  - Inter (body)
  - JetBrains Mono (captions)
- **Icons**: Material Symbols Outlined

## Getting Started

### Prerequisites
- Node.js >= 18.17.0
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles
│   ├── capabilities/        # Capabilities page
│   ├── products/            # Products catalog page
│   └── contact/             # Contact & quote page
├── components/
│   ├── layout/              # Navbar, Footer
│   ├── sections/            # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── LegacyCounter.tsx
│   │   ├── PortfolioGrid.tsx
│   │   ├── ProcessTimeline.tsx
│   │   └── HomeContact.tsx
│   └── ui/                  # Reusable UI components
├── public/                  # Static assets
├── tailwind.config.ts       # Design system configuration
└── tsconfig.json            # TypeScript configuration
```

## Design System

The Tailwind configuration includes:
- **Colors**: Primary, secondary, tertiary, surface variants
- **Typography**: Display, headline, body, and label text styles
- **Spacing**: Consistent 8px base unit with predefined scales
- **Effects**: Glass panel styling with backdrop filters

## Build Status

✅ Production build verified
- Zero TypeScript errors
- All pages optimized and prerendered
- Bundle size optimized with Next.js

## Deployment

Ready for deployment to:
- [Vercel](https://vercel.com) (recommended)
- Any Node.js hosting platform
- Docker containerization

## License

All rights reserved © 2024 Sampada Engineering Works

## Contact

For inquiries: contact@sampadaeng.com
