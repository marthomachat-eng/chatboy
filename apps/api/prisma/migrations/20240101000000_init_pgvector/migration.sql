-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Create the extension record for Prisma to track
INSERT INTO "Extension" ("name") VALUES ('vector')
ON CONFLICT ("name") DO NOTHING;