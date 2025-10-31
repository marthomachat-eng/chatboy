import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { ApiError, ValidationError } from '../types';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error occurred:', error);

  // Handle Zod validation errors
  if (error instanceof ZodError) {
    const validationErrors = error.errors.map(err => ({
      field: err.path.join('.'),
      message: err.message,
    }));

    const apiError: ApiError = {
      code: 'VALIDATION_ERROR',
      message: 'Invalid request data',
      statusCode: 400,
      validationErrors,
    };

    return res.status(400).json({
      success: false,
      error: apiError,
    });
  }

  // Handle known API errors
  if ('code' in error && 'statusCode' in error) {
    const apiError = error as ApiError;
    return res.status(apiError.statusCode).json({
      success: false,
      error: apiError,
    });
  }

  // Handle unknown errors
  const apiError: ApiError = {
    code: 'INTERNAL_SERVER_ERROR',
    message: process.env.NODE_ENV === 'production' 
      ? 'An unexpected error occurred' 
      : error.message,
    statusCode: 500,
  };

  res.status(500).json({
    success: false,
    error: apiError,
  });
};

// Helper function to create API errors
export class ApiErrorClass extends Error implements ApiError {
  code: string;
  statusCode: number;
  validationErrors?: ValidationError[];

  constructor(
    code: string,
    message: string,
    statusCode: number = 500,
    validationErrors?: ValidationError[]
  ) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.statusCode = statusCode;
    this.validationErrors = validationErrors;
  }
}

// Common error creators
export const createNotFoundError = (resource: string): ApiErrorClass =>
  new ApiErrorClass('NOT_FOUND', `${resource} not found`, 404);

export const createUnauthorizedError = (message: string = 'Unauthorized'): ApiErrorClass =>
  new ApiErrorClass('UNAUTHORIZED', message, 401);

export const createForbiddenError = (message: string = 'Forbidden'): ApiErrorClass =>
  new ApiErrorClass('FORBIDDEN', message, 403);

export const createValidationError = (message: string, validationErrors: ValidationError[]): ApiErrorClass =>
  new ApiErrorClass('VALIDATION_ERROR', message, 400, validationErrors);