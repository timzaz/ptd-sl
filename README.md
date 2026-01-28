# Perfect Touch Website

A modern, responsive website for Perfect Touch - Premier Furniture & Interior Design provider in Sierra Leone.

## Tech Stack

- **React Router v7** (Framework Mode)
- **Tailwind CSS v4** (CSS-first configuration)
- **Motion** (Animation library)
- **React Icons**
- **React Intersection Observer**
- **TypeScript**
- **Vite**

## Getting Started

### Prerequisites

- Node.js 20+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Type check
npm run typecheck
```

The development server will start at `http://localhost:5173`

## Project Structure

```
app/
├── routes/
│   └── _index.tsx              # Home page route
├── components/
│   ├── layout/                 # Header, Footer
│   ├── sections/               # All page sections
│   ├── ui/                     # Reusable UI components
│   └── animations/             # Animation wrappers
├── utils/
│   └── constants.ts            # Data and constants
├── root.tsx                    # Root layout
└── app.css                     # Tailwind CSS configuration
```

## Features

- ✅ Fully responsive design
- ✅ Dark mode support
- ✅ Smooth animations with Motion
- ✅ SEO optimized with meta tags
- ✅ Accessible components
- ✅ Modern UI with Tailwind CSS v4
- ✅ Team section with member profiles
- ✅ Portfolio filtering
- ✅ FAQ accordion
- ✅ Smooth scroll navigation

## Sections

1. **Hero** - Eye-catching landing section
2. **About** - Company information and stats
3. **Services** - 9 service offerings
4. **Portfolio** - Filterable project gallery
5. **Team** - Team member profiles
6. **Why Choose Us** - Key differentiators
7. **FAQ** - Frequently asked questions
8. **Contact** - Contact information
9. **Call To Action** - Final conversion section

## Deployment

### Netlify

The project is configured for Netlify deployment with `netlify.toml`. Simply connect your repository to Netlify and it will automatically build and deploy.

Build command: `npm run build`
Publish directory: `build/client`

## Customization

### Colors

Brand colors are defined in `app/app.css` using Tailwind CSS v4's `@theme` directive:

- Purple: Primary brand color
- Orange: Secondary accent color

### Content

Update content in `app/utils/constants.ts`:
- Team members
- Services
- Portfolio items
- FAQ items
- Why Choose Us items

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved - Perfect Touch
