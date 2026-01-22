# Artitec Web UI

Modern web application for the Artitec real estate platform, built with Next.js 15, TypeScript, and Tailwind CSS.

## Project Structure

The application is organized into clear domain-separated route groups and modules:

### Route Groups

```
src/app/
├── (marketing)/         # Public marketing pages (landing, features, pricing)
├── (public)/           # Limited freemium access with signup prompts
├── (auth)/             # Authentication flows (login, register, etc.)
├── (app)/              # Main authenticated customer application
└── (developer)/        # Internal developer tools and utilities
```

### Component Organization

```
src/components/
├── customer/           # Customer-facing app components
├── developer/          # Developer tool components
├── layout/             # Navigation and layout components
├── marketing/          # Marketing page components
├── public/             # Public access components
├── scrapers/           # Builder scraper components
├── shared/             # Shared utilities
└── ui/                 # Reusable UI primitives
```

### Service Organization

```
src/services/
├── customer/           # Customer-facing services (auth, dashboard, etc.)
├── developer/          # Developer-only services (scrapers, jobs, etc.)
├── api/                # Shared API services
└── shared/             # Shared utilities
```

### Context Organization

```
src/contexts/
├── customer/           # Customer contexts (Auth, Theme, Query)
└── developer/          # Developer contexts
```

## Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Server-Side Rendering** for optimal SEO
- **API Integration** with existing FastAPI backend
- **JWT Authentication** shared with iOS app
- **Freemium Strategy** with public access and signup prompts
- **Developer Tools** for data scraping and management

## Prerequisites

- Node.js 18+ and npm
- Access to Artitec Backend API

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env.local
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open browser**:
   - Customer App: http://localhost:3000
   - Developer Tools: http://localhost:3000/developer

## Available Routes

### Marketing Routes
- `/` - Landing page
- `/features` - Product features
- `/pricing` - Pricing tiers

### Public Routes (Freemium)
- `/explore` - Browse communities (limited)
- `/feed` - Activity feed preview (limited)

### Auth Routes
- `/login` - User login
- `/register` - User registration
- `/developer-login` - Developer access

### Authenticated App Routes
- `/dashboard` - User dashboard
- `/profile` - User profile
- `/settings` - Account settings

### Developer Routes
- `/developer/scrapers` - Builder data scrapers
- `/developer/jobs` - Background jobs
- `/developer/coverage` - Coverage maps

## Documentation

Comprehensive documentation is available in the `/docs` folder:

- **REORGANIZATION_PLAN.md** - Complete codebase structure plan
- **PUBLIC_ACCESS_STRATEGY.md** - Freemium access strategy
- **BUILDER_SCRAPER_ARCHITECTURE.md** - Scraper system design
- And more...

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context + React Query
- **Authentication**: JWT tokens
- **Icons**: Lucide React

## License

Proprietary - Artitec Platform
