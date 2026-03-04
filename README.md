# SPMSystem Frontend

Frontend web application for the SPM (Subcontracting Production Management) System built with React, TypeScript, and Vite.

## Tech Stack

- **React 19.2.0** - UI library
- **TypeScript 5.6.2** - Type safety
- **Vite 6.0.11** - Build tool and dev server
- **React Router v7.12.0** - Client-side routing
- **TanStack Query v5.90.16** - Server state management
- **Zustand v5.0.10** - Client state management
- **Axios v1.13.2** - HTTP client
- **TailwindCSS v3.4.17** - Utility-first CSS framework
- **date-fns v4.1.0** - Date formatting

## Prerequisites

- Node.js 20.x or higher
- pnpm (recomendado), yarn, o npm
- Backend API running on `http://localhost:8080` (default)

> **Gestor de paquetes recomendado:** usar `pnpm`. Es más rápido, usa menos disco y no duplica paquetes entre proyectos.
> ```bash
> npm install -g pnpm
> ```

## Project Structure

```
SPMSystem-frontend/
├── src/
│   ├── components/        # Reusable React components
│   │   ├── ProtectedRoute.tsx
│   │   └── index.ts
│   ├── pages/            # Page components
│   │   ├── LoginPage.tsx
│   │   ├── DashboardPage.tsx
│   │   └── index.ts
│   ├── services/         # API service layer
│   │   ├── api.ts        # Axios instance with interceptors
│   │   ├── auth.service.ts
│   │   └── orders.service.ts
│   ├── hooks/            # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useOrders.ts
│   │   └── index.ts
│   ├── store/            # Zustand stores
│   │   └── authStore.ts
│   ├── types/            # TypeScript type definitions
│   │   ├── api.ts
│   │   └── index.ts
│   ├── utils/            # Utility functions
│   │   ├── format.ts     # Formatting utilities
│   │   ├── validation.ts # Validation utilities
│   │   └── index.ts
│   ├── App.tsx           # Main app component with routes
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles and Tailwind
├── docker/
│   ├── docker-compose.yml
│   └── nginx.conf        # Production Nginx config
├── Dockerfile            # Production build
├── Dockerfile.dev        # Development build
└── .env.example          # Environment variables template

```

## Getting Started

### 1. Clone the Repository

```bash
cd SPMSystem-frontend
```

### 2. Install Dependencies

Con **pnpm** (recomendado):
```bash
pnpm install
```

Con **yarn**:
```bash
rm -f package-lock.json && yarn install
```

Con **npm**:
```bash
npm install
```

> No mezcles gestores de paquetes en el mismo proyecto. Usa solo uno y elimina los lock files de los otros.

### 3. Configure Environment Variables

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your settings:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8080
VITE_API_TIMEOUT=30000

# Feature Flags
VITE_USE_MOCK_API=false
VITE_DEBUG_MODE=false
```

### 4. Start Development Server

```bash
pnpm dev       # pnpm
yarn dev       # yarn
npm run dev    # npm
```

The application will be available at `http://localhost:5173`

### 5. Login with Demo Credentials

```
Email: admin@spmsystem.com
Password: admin123
```

## Available Scripts

### Development

```bash
pnpm dev             # Start development server with hot reload
pnpm build           # Build for production
pnpm preview         # Preview production build locally
pnpm lint            # Run ESLint
```

> Sustituye `pnpm` por `yarn` o `npm run` según el gestor que uses.

### Docker

#### Development with Docker

```bash
# Build and run development container
cd docker
docker-compose up dev

# Access at http://localhost:5173
```

#### Production with Docker

```bash
# Build and run production container
cd docker
docker-compose up prod

# Access at http://localhost:3000
```

Or build manually:

```bash
# Build production image
docker build -t spmsystem-frontend:latest .

# Run production container
docker run -p 3000:80 spmsystem-frontend:latest
```

## Key Features

### Authentication
- Token-based authentication with JWT
- Automatic token injection in API requests
- Persistent authentication state (localStorage)
- Auto-redirect on 401 responses
- Protected routes with authentication checks

### Routing
- `/login` - Login page (redirects to dashboard if authenticated)
- `/dashboard` - Main dashboard (protected, shows orders)
- `/` - Root redirect based on auth state
- `*` - Catch-all redirects to root

### API Integration
- Centralized axios instance with interceptors
- Automatic error handling
- Request/response transformation
- Token management
- Type-safe API calls

### State Management
- **Server State**: TanStack Query for API data caching and synchronization
- **Client State**: Zustand for authentication and UI state
- Optimistic updates and cache invalidation
- Automatic refetch on stale data

## Architecture Decisions

### Why TanStack Query?
- Automatic caching and background refetching
- Optimistic updates and mutations
- Built-in loading and error states
- Devtools for debugging

### Why Zustand?
- Lightweight (< 1KB)
- No boilerplate compared to Redux
- Simple API with hooks
- Persist middleware for localStorage

### Why Axios over Fetch?
- Interceptors for global request/response handling
- Automatic JSON transformation
- Better error handling
- Request cancellation support

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8080` |
| `VITE_API_TIMEOUT` | API request timeout (ms) | `30000` |
| `VITE_USE_MOCK_API` | Use mock API instead of real backend | `false` |
| `VITE_DEBUG_MODE` | Enable debug logging | `false` |

## API Endpoints Used

The frontend connects to these backend endpoints:

- `GET /api/ping` - Health check
- `POST /api/auth/login` - User authentication
- `POST /api/auth/logout` - User logout
- `GET /api/orders` - List orders
- `GET /api/orders/:id` - Get order details
- `POST /api/orders` - Create new order
- `POST /api/orders/:id/designs` - Upload design file

## Code Style and Conventions

### TypeScript
- Strict mode enabled
- Explicit return types for functions
- Interface over type for object shapes
- Avoid `any`, use `unknown` if type is uncertain

### React
- Functional components with hooks
- Custom hooks for reusable logic
- Props interfaces for all components
- Error boundaries for error handling

### Naming Conventions
- Components: PascalCase (`LoginPage.tsx`)
- Files: camelCase or kebab-case
- Hooks: camelCase with `use` prefix (`useAuth.ts`)
- Constants: UPPER_SNAKE_CASE
- Types/Interfaces: PascalCase

### File Organization
- Group by feature/domain, not by type
- Index files for clean exports
- Separate concerns (UI, logic, data)

## Troubleshooting

### Port Already in Use

If port 5173 is already in use:

```bash
# Find and kill the process
lsof -ti:5173 | xargs kill -9

# Or change port in vite.config.ts
```

### API Connection Issues

Ensure the backend is running and accessible:

```bash
curl http://localhost:8080/api/ping
```

Check CORS settings in the backend if you see CORS errors.

### Build Errors

Clear cache and reinstall:

```bash
# pnpm
rm -rf node_modules pnpm-lock.yaml && pnpm install

# yarn
rm -rf node_modules yarn.lock && yarn install

# npm
rm -rf node_modules package-lock.json && npm install
```

## Production Deployment

### Build Optimization

The production build includes:
- Code splitting
- Tree shaking
- Minification
- Gzip compression (via Nginx)
- Static asset caching

### Nginx Configuration

The included `nginx.conf` provides:
- Gzip compression
- Security headers
- SPA routing support
- Static asset caching
- API proxy (if needed)

### Environment Variables in Production

Set environment variables at build time:

```bash
VITE_API_BASE_URL=https://api.production.com npm run build
```

Or use a `.env.production` file.

## Contributing

1. Follow the existing code style
2. Write meaningful commit messages
3. Add tests for new features
4. Update documentation as needed

## License

This project is part of the SPMSystem suite.
