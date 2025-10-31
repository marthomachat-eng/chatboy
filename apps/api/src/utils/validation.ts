import { z } from 'zod';

// Common validation schemas
export const paginationSchema = z.object({
  page: z.string().transform(Number).default('1').pipe(z.number().min(1)),
  limit: z.string().transform(Number).default('10').pipe(z.number().min(1).max(100)),
});

export const idSchema = z.string().cuid('Invalid ID format');

export const emailSchema = z.string().email('Invalid email format');

// Helper to create pagination response
export const createPaginationResponse = <T>(
  data: T[],
  page: number,
  limit: number,
  total: number
) => {
  const totalPages = Math.ceil(total / limit);
  
  return {
    success: true,
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  };
};

// Helper to validate and transform query parameters
export const parseQueryParams = <T>(schema: z.ZodSchema<T>, query: any): T => {
  return schema.parse(query);
};