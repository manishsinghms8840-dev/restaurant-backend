import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/app-error";
export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.status).json({
      success: false,
      message: err.message,
      details: err.details || null
    });
  }
  console.error(err);
  return res.status(500).json({ success: false, message: "Internal Server Error", details: null });
}
