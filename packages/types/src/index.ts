// User related types
export interface User {
  id: string
  email: string
  username: string
  avatar?: string
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

// Authentication types
export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  username: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken: string
}

// Message types
export interface Message {
  id: string
  content: string
  userId: string
  conversationId: string
  createdAt: Date
  updatedAt: Date
}

export interface Conversation {
  id: string
  title: string
  userId: string
  createdAt: Date
  updatedAt: Date
  messages?: Message[]
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Environment configuration types
export interface DatabaseConfig {
  url: string
  ssl?: boolean
}

export interface AuthConfig {
  jwtSecret: string
  jwtExpiresIn: string
  refreshTokenSecret: string
  refreshTokenExpiresIn: string
}

export interface StorageConfig {
  uploadsPath: string
  maxFileSize: number
  allowedMimeTypes: string[]
}

export interface AppConfig {
  database: DatabaseConfig
  auth: AuthConfig
  storage: StorageConfig
  geminiApiKey: string
  port: number
  nodeEnv: 'development' | 'production' | 'test'
}