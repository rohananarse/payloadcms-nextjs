# Dynamic Pages Integration Guide

This document explains how to convert your static pages to use Sanity CMS data.

## Overview

Your static pages are currently showing hardcoded content. We'll update them to fetch data from Sanity CMS so you can manage everything from the Studio dashboard.

## Architecture

```
Page Component (Server Component)
  ↓
sanity.queries.ts (Fetch data)
  ↓
Sanity API (GET data)
  ↓
Page renders with dynamic content
```

## Step 1: Set Environment Variables

Create `.env.local` in root:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

## Step 2: Update Page - Example: Products Page

### Before (Static)

```tsx
// app/products/page.tsx
const products = [
  {
    id: 1,
    title: 'Blanking Tool Sets',
    // ... hardcoded data
  },
  // ... more hardcoded products
]

export default function ProductsPage() {
  return (
    // render hardcoded products
  )
}
```

### After (Dynamic from CMS)

```tsx
// app/products/page.tsx
import {getProducts} from '@/lib/sanity.queries'

export default async function ProductsPage() {
  const products = await getProducts()
  
  return (
    <div>
      {products.map(product => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )
}
```

## Step 3: Example Implementation - Hero Section

Replace current hero with CMS-powered version:

```tsx
// components/sections/HeroSection.tsx
import {getHeroContent} from '@/lib/sanity.queries'
import {urlFor} from '@/lib/sanity.queries'

export default async function HeroSection() {
  const hero = await getHeroContent()
  
  if (!hero) return null
  
  return (
    <div className="min-h-screen pt-16 flex items-center" style={{
      backgroundImage: `url(${urlFor(hero.backgroundImage).url()})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}>
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <span className="font-label-caps text-label-caps text-primary">
          ESTABLISHED {hero.established}
        </span>
        <h1 className="font-display-lg text-headline-lg mt-4">
          {hero.title}
        </h1>
        <p className="font-body-lg text-on-surface-variant mt-4">
          {hero.description}
        </p>
        <div className="flex gap-4 mt-8">
          <button className="px-8 py-3 bg-primary-container text-on-primary-container">
            {hero.primaryCta}
          </button>
          <button className="px-8 py-3 border border-primary text-primary">
            {hero.secondaryCta}
          </button>
        </div>
      </div>
    </div>
  )
}
```

## Step 4: Update Components to Accept Data

### Before (Hardcoded)

```tsx
export default function LegacyCounter() {
  return (
    <div>
      <Stat value="30+" label="Years" />
      <Stat value="ISO" label="Certified" />
      <Stat value="450+" label="Projects" />
    </div>
  )
}
```

### After (CMS Data)

```tsx
import {getStats} from '@/lib/sanity.queries'

interface Stat {
  label: string
  value: string
}

interface LegacyCounterProps {
  stats?: Stat[]
}

export default async function LegacyCounter() {
  const stats = await getStats()
  
  return (
    <div>
      {stats?.map(stat => (
        <Stat key={stat.label} value={stat.value} label={stat.label} />
      ))}
    </div>
  )
}

function Stat({value, label}: Stat) {
  return (
    <div>
      <h3 className="font-display-lg">{value}</h3>
      <p className="text-label-caps">{label}</p>
    </div>
  )
}
```

## Step 5: Image Handling

Always use `urlFor()` for images:

```tsx
import {urlFor} from '@/lib/sanity.queries'

export default function ProductImage({product}) {
  return (
    <img
      src={urlFor(product.image)
        .width(500)
        .height(500)
        .url()}
      alt={product.title}
    />
  )
}
```

## Step 6: Conditional Rendering

Handle cases where content might not exist:

```tsx
export default async function ProductsPage() {
  const products = await getProducts()
  
  if (!products || products.length === 0) {
    return <div>No products available yet.</div>
  }
  
  return (
    // render products
  )
}
```

## Pages to Update (Priority Order)

### 1. Home Page (app/page.tsx)
Update sections to use CMS data:
- [ ] HeroSection - use getHeroContent()
- [ ] LegacyCounter - use getStats()
- [ ] PortfolioGrid - use getCapabilities()
- [ ] ProcessTimeline - keep as is
- [ ] HomeContact - use getContactInfo()

### 2. Products Page (app/products/page.tsx)
- [ ] Fetch products with getProducts()
- [ ] Render in grid with CMS data
- [ ] Use urlFor() for images

### 3. Capabilities Page (app/capabilities/page.tsx)
- [ ] Fetch capabilities with getCapabilities()
- [ ] Filter by category
- [ ] Display machinery and toolroom sections

### 4. Contact Page (app/contact/page.tsx)
- [ ] Get contact info from getContactInfo()
- [ ] Display phone, email, address from CMS
- [ ] Show operational hours from CMS
- [ ] Use map image from CMS

## Testing Locally

```bash
# 1. Start Sanity Studio
npm run sanity:dev
# Opens at http://localhost:3333

# 2. In another terminal, start Next.js
npm run dev
# Opens at http://localhost:3000

# 3. Add content in Sanity Studio
# 4. Refresh Next.js pages to see changes
```

## Cache Invalidation

Next.js caches fetches. For development:

```tsx
// Revalidate every 60 seconds
export const revalidate = 60
```

For production:

```tsx
// Revalidate every 24 hours (86400 seconds)
export const revalidate = 86400
```

## Error Handling

```tsx
export default async function ProductsPage() {
  try {
    const products = await getProducts()
    return renderProducts(products)
  } catch (error) {
    console.error('Failed to fetch products:', error)
    return <div>Failed to load products. Please try again later.</div>
  }
}
```

## Next Steps

1. **Create Sanity Account** - sanity.io/manage
2. **Set Environment Variables** - Copy project ID to .env.local
3. **Start Sanity Studio** - npm run sanity:dev
4. **Add Sample Content** - Create a few products/capabilities
5. **Update One Page** - Start with products page
6. **Test Integration** - Verify data loads correctly
7. **Update Remaining Pages** - Follow same pattern
8. **Deploy** - Push to GitHub, Vercel handles the rest

## Common Issues

### "Cannot find module 'sanity'"
```bash
npm install next-sanity --legacy-peer-deps
```

### "Data not loading"
- Check .env.local file exists
- Verify project ID is correct
- Ensure content is published in Sanity
- Check browser network tab for API errors

### "Images broken"
- Use urlFor() helper function
- Sanity must be initialized with API settings
- Check image is uploaded to Sanity

## Database & Editing

In Sanity Studio, you get:

✅ **Visual Content Editor**
  - Rich text editing
  - Image upload & optimization
  - SEO preview

✅ **Real-time Collaboration**
  - Multiple editors at once
  - Version history
  - Comments on content

✅ **Content Scheduling** (Pro)
  - Schedule publish dates
  - Content workflows

✅ **Team Permissions**
  - Role-based access
  - Content ownership

---

**Ready to integrate?**

1. Go to CMS_SETUP.md for detailed setup
2. Create Sanity account
3. Start Sanity Studio
4. Begin with one page update
5. Test thoroughly
6. Deploy!
