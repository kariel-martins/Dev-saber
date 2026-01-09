import { Request, Response, NextFunction } from "express";
import { AppError } from "../../errors/AppError";

const DEBUG = process.env.DEBUG === "true";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  
  if (err instanceof AppError) {
    console.error(
      `[APP ERROR] ${err.context ?? "APP"} → ${err.message}`
    );

    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  if (DEBUG) {
    console.error(`[UNEXPECTED] ${err.message}`, { stack: err.stack });
  } else {
    console.error(`[UNEXPECTED] ${err.message}`);
  }

  return res.status(500).json({
    status: "error",
    message: "Erro interno no servidor.",
  });
}
