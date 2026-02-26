// API Response utility

export interface ErrorDetails {
  field?: string;
  message: string;
}

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public details?: ErrorDetails[]
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const successResponse = <T>(data: T, message: string = 'Success') => {
  return {
    success: true,
    message,
    data
  };
};

export const errorResponse = (error: unknown, statusCode: number = 500) => {
  if (error instanceof ApiError) {
    return {
      success: false,
      statusCode: error.statusCode,
      message: error.message,
      details: error.details
    };
  }

  const message = error instanceof Error ? error.message : 'An unknown error occurred';
  return {
    success: false,
    statusCode,
    message
  };
};
