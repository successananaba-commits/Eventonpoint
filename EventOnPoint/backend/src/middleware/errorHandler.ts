import { Response, NextFunction } from 'express';
import { ApiError } from '../utils/response';
import { AuthenticatedRequest } from './auth';

export const errorHandler = (
  err: Error | ApiError,
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', err);

  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      details: err.details
    });
    return;
  }

  res.status(500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
};
