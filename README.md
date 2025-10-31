# API Base Setup

A comprehensive Express.js API setup with TypeScript, Prisma, PostgreSQL, and pgvector support.

## Features

- ✅ Express.js with TypeScript
- ✅ Prisma ORM with PostgreSQL
- ✅ pgvector extension for vector embeddings
- ✅ Comprehensive middleware stack (compression, helmet, CORS, rate limiting)
- ✅ Structured error handling with Zod validation
- ✅ Pino logging
- ✅ Modular route structure
- ✅ Configuration management with dotenv + Zod
- ✅ Shared types package
- ✅ Docker Compose for database

## Quick Start

### Prerequisites

- Node.js 18+
- Docker and Docker Compose

### Setup

1. **Install dependencies**
   ```bash
   npm install
   cd apps/api && npm install
   cd ../../packages/types && npm install
   ```

2. **Start the database**
   ```bash
   docker-compose up -d
   ```

3. **Set up environment variables**
   ```bash
   cp apps/api/.env.example apps/api/.env
   ```
   
   Update `DATABASE_URL` in your `.env` file:
   ```
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/api_base
   ```

4. **Run database migrations**
   ```bash
   cd apps/api
   npm run prisma:migrate
   ```

5. **Generate Prisma client**
   ```bash
   npm run prisma:generate
   ```

6. **Start the development server**
   ```bash
   cd apps/api
   npm run dev
   ```

The API will be available at `http://localhost:3001`

## Project Structure

```
├── apps/
│   └── api/                 # Express API application
│       ├── src/
│       │   ├── config/       # Configuration (env, database)
│       │   ├── middleware/   # Express middleware
│       │   ├── routes/       # API routes
│       │   ├── utils/        # Utility functions
│       │   ├── app.ts        # Express app setup
│       │   └── index.ts      # Entry point
│       ├── prisma/           # Prisma schema and migrations
│       └── package.json
├── packages/
│   └── types/               # Shared TypeScript types
│       ├── src/
│       └── package.json
├── docker-compose.yml       # PostgreSQL + pgvector
└── package.json            # Root monorepo config
```

## Available Scripts

### API (`apps/api`)

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:reset` - Reset database
- `npm run prisma:studio` - Open Prisma Studio

### Root

- `npm run dev` - Start all services in development mode
- `npm run build` - Build all packages
- `npm run lint` - Lint all packages
- `npm run test` - Run all tests

## API Endpoints

### Health
- `GET /health` - Health check
- `GET /api/health` - Detailed health check with database status

### Users
- `GET /api/users` - List users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Documents
- `GET /api/documents` - List documents
- `GET /api/documents/:id` - Get document by ID
- `POST /api/documents` - Create document
- `PUT /api/documents/:id` - Update document
- `DELETE /api/documents/:id` - Delete document

### Messages
- `GET /api/messages` - List messages
- `GET /api/messages/:id` - Get message by ID
- `POST /api/messages` - Create message
- `PUT /api/messages/:id` - Update message
- `DELETE /api/messages/:id` - Delete message

### Personas
- `GET /api/personas` - List personas
- `GET /api/personas/:id` - Get persona by ID
- `POST /api/personas` - Create persona
- `PUT /api/personas/:id` - Update persona
- `DELETE /api/personas/:id` - Delete persona

## Database Schema

The application includes the following models:

- **User** - User accounts with email and name
- **Document** - Text documents with content
- **Chunk** - Document chunks with vector embeddings
- **Message** - Chat messages with role (user/assistant)
- **Persona** - AI personas with system prompts

## Vector Search with pgvector

The `Chunk` model includes an `embedding` field using pgvector's `Float[]` type for storing vector embeddings. This enables:

- Semantic search capabilities
- RAG (Retrieval Augmented Generation) implementations
- Similarity search on document chunks

## Rate Limiting

The API includes tiered rate limiting:

- **Default**: 100 requests per 15 minutes
- **Auth routes**: 5 requests per 15 minutes
- **Admin routes**: 2 requests per 15 minutes

## Error Handling

All errors return structured JSON responses:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "validationErrors": [...] // Only for validation errors
  }
}
```

## Environment Variables

See `apps/api/.env.example` for all available environment variables.

## Development

### Adding New Routes

1. Create a new route file in `apps/api/src/routes/`
2. Export the router as `router as [name]Router`
3. Import and add to `apps/api/src/routes/index.ts`

### Database Changes

1. Update `apps/api/prisma/schema.prisma`
2. Run `npm run prisma:migrate` to create migration
3. Run `npm run prisma:generate` to update client

### Adding New Types

1. Update `packages/types/src/index.ts`
2. Import types in API routes as needed

## License

MIT