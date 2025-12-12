# Artitec Web UI

Modern web application for the Artitec real estate platform, built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Server-Side Rendering** for optimal SEO
- **API Integration** with existing FastAPI backend
- **JWT Authentication** shared with iOS app

## Prerequisites

- Node.js 18+ and npm
- Access to Artitec Backend API (running at http://100.94.199.71:8000)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your API URL if different from default.

3. **Run the development server**:
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
artitec-web-ui/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # Reusable UI components
│   │   ├── ui/           # Base UI components
│   │   ├── layout/       # Layout components
│   │   └── features/     # Feature-specific components
│   ├── services/         # API integration layer
│   │   └── api/          # API client and service methods
│   ├── types/            # TypeScript type definitions
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilities and helpers
│   ├── constants/        # App constants
│   └── contexts/         # React contexts
├── public/               # Static assets
└── ...config files
```

## API Integration

The web app connects to the same FastAPI backend as the iOS app:

- **Base URL**: `http://100.94.199.71:8000/v1`
- **Authentication**: JWT tokens (Bearer)
- **Endpoints**: `/auth`, `/profiles`, `/properties`, `/media`, etc.

### API Client

Located in `src/services/api/client.ts`, the API client handles:
- Automatic token injection
- Request/response interceptors
- Error handling
- TypeScript typing

### Usage Example

```typescript
import { apiClient } from '@/services/api/client';

// GET request
const data = await apiClient.get('/properties');

// POST request with auth
const response = await apiClient.post('/auth/login', {
  email: 'user@example.com',
  password: 'password123'
});
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **State Management**: React Context + Hooks

## Architecture

The Artitec platform follows a microservices architecture:

```
┌─────────────────┐
│  Artitec-Web-UI │  (This Repository - Next.js)
│  (Port 3000)    │
└────────┬────────┘
         │
         │  HTTP/REST
         ▼
┌─────────────────┐
│ Artitec-Backend │  (FastAPI Backend)
│  (Port 8000)    │
└────────┬────────┘
         │
         │  MySQL
         ▼
┌─────────────────┐
│   Database      │
│   (Port 3306)   │
└─────────────────┘
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | `http://100.94.199.71:8000/v1` |
| `NEXT_PUBLIC_APP_NAME` | Application name | `Artitec` |

## Development

### Adding New API Endpoints

1. Define types in `src/types/api.ts`
2. Create service method in `src/services/api/`
3. Use in components with proper error handling

### Code Style

- Use TypeScript for all new files
- Follow existing component structure
- Use Tailwind utility classes for styling
- Implement proper error handling and loading states

## Deployment

The web app can be deployed to:
- **Vercel** (recommended for Next.js)
- **AWS** / **GCP** / **Azure**
- **Docker** containers
- **Traditional** web servers

Build command: `npm run build`
Start command: `npm run start`

## Related Repositories

- **Backend API**: `Artitec-Backend-API`
- **iOS App**: `Artitec-iOS-UI`

## License

Proprietary - Artitec Platform

## Support

For issues or questions, contact the development team.
