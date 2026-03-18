import { Response } from 'express';
import { ApiResponse } from './api-response';

export const successResponse = <T>(
  res: Response,
  data: T,
  message = 'Operación exitosa',
  status = 200
) => {
  const response: ApiResponse<T> = {
    success: true,
    message,
    data,
  };

  return res.status(status).json(response);
};

export const errorResponse = (
  res: Response,
  message = 'Error interno del servidor',
  error?: unknown,
  status = 500
) => {
  const response: ApiResponse<null> = {
    success: false,
    message,
    data: null,
    error: error instanceof Error ? error.message : String(error),
  };

  return res.status(status).json(response);
};