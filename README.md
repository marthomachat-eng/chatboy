# Chatboy Monorepo

AI-powered chat application built with a modern full-stack architecture using Next.js 14, Express.js, TypeScript, and PostgreSQL with pgvector for vector operations.

## 🏗️ Architecture

This monorepo follows a clean workspace structure:

```
chatboy/
├── apps/
│   ├── web/           # Next.js 14 frontend (App Router)
│   └── api/           # Express.js backend API
├── packages/
│   └── types/         # Shared TypeScript definitions
├── docker-compose.yml # Development environment
└── README.md
```

## 🛠️ Technology Stack

### Frontend (`apps/web`)
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Package Manager**: PNPM

### Backend (`apps/api`)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL with pgvector
- **Authentication**: JWT
- **File Storage**: Multer

### Shared (`packages/types`)
- **Language**: TypeScript
- **Purpose**: Shared type definitions across workspace

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PNPM 8+
- Docker & Docker Compose
- PostgreSQL (if running locally)
- Gemini API key

### Installation

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Set up environment variables**:
   ```bash
   # Copy environment templates
   cp apps/web/.env.example apps/web/.env.local
   cp apps/api/.env.example apps/api/.env.local
   ```

3. **Start development environment**:
   ```bash
   # Using Docker Compose (recommended)
   docker-compose up -d
   
   # Or run services locally
   pnpm dev
   ```

4. **Access the applications**:
   - Frontend: http://localhost:3000
   - API: http://localhost:3001
   - API Health: http://localhost:3001/health

## 📁 Workspace Structure

### Apps

#### `apps/web` - Frontend Application
Next.js 14 application using the App Router pattern with:
- TypeScript configuration extending root config
- Tailwind CSS for styling
- Path aliases for clean imports
- Shared types from `@chatboy/types`

#### `apps/api` - Backend API
Express.js server with:
- TypeScript configuration extending root config
- CORS and security middleware
- JWT authentication setup
- File upload capabilities
- PostgreSQL integration ready

### Packages

#### `packages/types` - Shared Types
Common TypeScript definitions including:
- User and authentication types
- Message and conversation models
- API response interfaces
- Environment configuration types

## 🛠️ Development Workflow

### Available Scripts

Root-level scripts (run from project root):

```bash
# Development (runs all apps in parallel)
pnpm dev

# Build all applications
pnpm build

# Run linting across all packages
pnpm lint

# Run type checking across all packages
pnpm type-check

# Run tests across all packages
pnpm test

# Clean build artifacts and dependencies
pnpm clean
```

Package-specific scripts:

```bash
# Run specific app
pnpm --filter @chatboy/web dev
pnpm --filter @chatboy/api dev

# Build specific package
pnpm --filter @chatboy/types build
```

### Code Quality

The monorepo includes comprehensive tooling:

- **TypeScript**: Strict type checking with path aliases
- **ESLint**: Code linting with TypeScript support
- **Prettier**: Code formatting with consistent style
- **Shared Configs**: Centralized tooling configuration

### Environment Configuration

#### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_GEMINI_API_KEY=your-api-key
```

#### Backend (`.env`)
```env
DATABASE_URL=postgresql://...
JWT_SECRET=your-jwt-secret
GEMINI_API_KEY=your-gemini-key
UPLOADS_PATH=./uploads
```

## 🐳 Docker Development

### Docker Compose Services

1. **PostgreSQL**: Database with pgvector extension
2. **API**: Express.js backend service
3. **Web**: Next.js frontend application

### Development Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild specific service
docker-compose up -d --build api
```

### Database Setup

The PostgreSQL container includes:
- pgvector extension for vector operations
- UUID support
- Full-text search capabilities
- Automated initialization via `init-db.sql`

## 📝 Environment Variables

### Required Variables

#### Backend
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: JWT signing secret
- `GEMINI_API_KEY`: Google Gemini API key
- `UPLOADS_PATH`: File upload directory

#### Frontend
- `NEXT_PUBLIC_API_URL`: API base URL
- `NEXT_PUBLIC_GEMINI_API_KEY`: Gemini API key (if needed client-side)

### Optional Variables

#### Backend
- `PORT`: Server port (default: 3001)
- `NODE_ENV`: Environment (development/production)
- `ADMIN_EMAIL/USERNAME/PASSWORD`: Initial admin credentials

## 🔄 Deployment

### Production Build

```bash
# Build all applications
pnpm build

# Start production servers
pnpm start
```

### Docker Production

```bash
# Build and deploy with Docker Compose
docker-compose -f docker-compose.yml up -d --build
```

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Run tests for specific package
pnpm --filter @chatboy/api test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and type checking
5. Submit a pull request

## 📚 Next Steps

This initial bootstrap provides the foundation for:

- [ ] User authentication system
- [ ] Real-time chat functionality
- [ ] AI integration with Gemini
- [ ] File upload and management
- [ ] Vector search capabilities
- [ ] Admin dashboard
- [ ] Rate limiting and security
- [ ] Monitoring and logging
- [ ] CI/CD pipeline setup

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.