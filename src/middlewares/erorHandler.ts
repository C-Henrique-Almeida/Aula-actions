import {
  Request,
  Response,
  NextFunction
} from "express";

import { AppError } from "../utils/AppError";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {

  if (err instanceof AppError) {

    return res.status(err.statusCode).json({
      sucesso: false,
      mensagem: err.message
    });

  }

  console.error(err);

  return res.status(500).json({
    sucesso: false,
    mensagem: "Erro interno do servidor"
  });

}