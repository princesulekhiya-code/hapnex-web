# Hapnex Innovations - Corporate Website

> **Where Ideas Become Intelligent Solutions**

A premium, enterprise-level corporate website built with React, TypeScript, and Framer Motion. Features stunning animations, dark/light mode support, and a world-class user experience.

![Hapnex Innovations](./public/preview.png)

## 🌟 Features

### Design & UX
- ✨ **Premium Design**: Apple/Stripe/Vercel-level aesthetics
- 🌓 **Dark/Light Mode**: System preference detection + manual toggle
- 🎨 **Glassmorphism**: Modern glass-card effects with blur
- 🎭 **Smooth Animations**: Framer Motion powered micro-interactions
- 📱 **Fully Responsive**: Mobile-first design approach
- ♿ **Accessible**: WCAG compliant with keyboard navigation

### Technical Excellence
- ⚡ **Lightning Fast**: Vite-powered development and build
- 🎯 **TypeScript**: Type-safe codebase
- 🧩 **Component-Driven**: Modular, reusable architecture
- 🔍 **SEO Optimized**: Meta tags, semantic HTML, schema markup
- 🚀 **Performance**: Optimized animations and lazy loading
- 📊 **Analytics Ready**: Easy integration with tracking tools

### Key Sections
- 🏠 **Hero Section**: Animated gradient background with rotating text
- 📈 **Trust Section**: Animated counting statistics
- 💼 **Services**: Interactive service cards with hover effects
- 🎯 **About**: Vision, Mission, and Ambition
- 📞 **Contact**: Form with validation + contact info
- 💬 **WhatsApp**: Floating contact button
- 🦶 **Footer**: Comprehensive sitemap and newsletter

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx       # Landing hero with animations
│   │   ├── TrustSection.tsx      # Statistics with count-up
│   │   ├── ServicesSection.tsx   # Service cards
│   │   ├── AboutSection.tsx      # Vision/Mission/Ambition
│   │   └── ContactSection.tsx    # Contact form
│   ├── Header.tsx                # Sticky navigation
│   ├── Footer.tsx                # Site footer
│   ├── LoadingScreen.tsx         # Animated loader
│   └── FloatingWhatsApp.tsx      # WhatsApp CTA button
├── contexts/
│   └── ThemeContext.tsx          # Dark/light mode management
├── styles/
│   └── globals.css               # Global styles & design system
├── App.tsx                       # Main app component
└── main.tsx                      # Entry point
```

## 🎨 Design System

### Color Palette

**Dark Mode (Default)**
- Background: `#0a0e1a` → `#111827` → `#1a1f35`
- Text: `#f8fafc` → `#94a3b8` → `#64748b`
- Accent: `#3b82f6` (Blue) → `#06b6d4` (Cyan)

**Light Mode**
- Background: `#ffffff` → `#f8fafc` → `#f1f5f9`
- Text: `#0f172a` → `#475569` → `#64748b`
- Accent: `#2563eb` (Blue) → `#0891b2` (Cyan)

### Typography
- **Headings**: Space Grotesk (700-800 weight)
- **Body**: Inter (300-600 weight)
- **Scale**: Fluid typography with clamp()

### Spacing
- Section padding: `8rem` (desktop) / `4rem` (mobile)
- Container max-width: `1400px`
- Grid gaps: `6-12px` based on context

## 🛠️ Customization

### Update Company Info

Edit content in respective section files:
- Vision/Mission: `src/components/sections/AboutSection.tsx`
- Services: `src/components/sections/ServicesSection.tsx`
- Contact: `src/components/sections/ContactSection.tsx`

### Change Colors

Update CSS variables in `src/styles/globals.css`:

```css
:root {
  --accent-primary: #your-color;
  --accent-secondary: #your-color;
}
```

### Add New Sections

1. Create component in `src/components/sections/`
2. Import and add to `src/App.tsx`
3. Update navigation in `src/components/Header.tsx`

## 📦 Dependencies

### Core
- **React 18**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool

### Animation & UI
- **Framer Motion**: Animation library
- **Lucide React**: Icon system

### Development
- **ESLint**: Code linting
- **TypeScript ESLint**: TS-specific linting

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📈 Performance

- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Cumulative Layout Shift: < 0.1

## 🔒 Security

- No external data collection
- Form validation (client-side)
- Secure headers recommended for production
- HTTPS required for production deployment

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

### Manual

```bash
npm run build
# Serve dist/ folder with any static host
```

## 📝 License

© 2026 Hapnex Innovations Pvt. Ltd. All rights reserved.

## 🤝 Support

For support, email contact@hapnex.com or visit our website.

---

**Built with ❤️ by Hapnex Innovations**
