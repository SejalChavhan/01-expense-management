import {
  Request,
  Response,
  NextFunction
} from "express";

import { ZodError } from "zod";
import { AppError } from "../shared/errors/AppError";

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (res.headersSent) {
    next(err);
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: err.issues
    });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message
    });
    return;
  }

  if ((err as { code?: number })?.code === 11000) {
    res.status(409).json({
      success: false,
      message: "Record already exists"
    });
    return;
  }

  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
};