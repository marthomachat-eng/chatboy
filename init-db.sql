-- Initialize chatboy database with required extensions
-- Enable the pgvector extension for vector operations
CREATE EXTENSION IF NOT EXISTS vector;

-- Create additional useful extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create indexes for better performance (will be created when tables are added)
-- These are placeholders for when we create the actual schema

-- Example: Full-text search index
-- CREATE INDEX IF NOT EXISTS idx_messages_content_gin ON messages USING gin(to_tsvector('english', content));

-- Example: Vector similarity search index
-- CREATE INDEX IF NOT EXISTS idx_embeddings_vector ON embeddings USING ivfflat (vector vector_cosine_ops);

-- Set up database configuration
ALTER SYSTEM SET search_path = public, extensions;
COMMIT;