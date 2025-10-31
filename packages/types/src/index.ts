// User related types
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserInput {
  email: string;
  name?: string;
}

// Document related types
export interface Document {
  id: string;
  title: string;
  content: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDocumentInput {
  title: string;
  content: string;
  userId: string;
}

// Chunk related types
export interface Chunk {
  id: string;
  documentId: string;
  content: string;
  embedding: number[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateChunkInput {
  documentId: string;
  content: string;
  embedding: number[];
}

// Message related types
export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  userId: string;
  personaId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateMessageInput {
  content: string;
  role: 'user' | 'assistant';
  userId: string;
  personaId?: string;
}

// Persona related types
export interface Persona {
  id: string;
  name: string;
  description?: string;
  systemPrompt?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePersonaInput {
  name: string;
  description?: string;
  systemPrompt?: string;
  userId: string;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Error types
export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiError {
  code: string;
  message: string;
  statusCode: number;
  validationErrors?: ValidationError[];
}