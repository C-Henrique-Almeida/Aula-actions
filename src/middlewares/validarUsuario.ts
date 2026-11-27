import {
  Request,
  Response,
  NextFunction
} from "express";

export function validarUsuario(
  req: Request,
  res: Response,
  next: NextFunction
) {

  const { nome, email } = req.body;

  if (!nome || !email) {

    return res.status(400).json({
      mensagem: "Nome e email são obrigatórios"
    });

  }

  next();

}