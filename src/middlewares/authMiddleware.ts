import type {
    Request,
    Response,
    NextFunction
} from "express";

import jwt, { type JwtPayload } from "jsonwebtoken";
import { Role } from "../types/Role";

interface TokenPayload extends JwtPayload {
  id: number;
  nome: string;
  email: string;
  role: Role;
}

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {

  // Verifica se o cabeçalho existe
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Token não informado"
    });
  }

  // Separa o esquema Bearer do token
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({
      message: "Formato de token inválido"
    });
  }

  // Recupera a chave secreta
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return res.status(500).json({
      message: "Configuração de autenticação ausente"
    });
  }

  try {

    // Verifica a assinatura e validade
    const decoded = jwt.verify(token, secret);

    if (
      typeof decoded === "string" ||
      typeof decoded.id !== "number" ||
      typeof decoded.nome !== "string" ||
      typeof decoded.email !== "string" ||
      !Object.values(Role).includes(decoded.role as Role)
    ) {
      return res.status(401).json({
        message: "Conteúdo do token inválido"
      });
    }

    const usuario = decoded as TokenPayload;

    // Disponibiliza o usuário para as próximas etapas
    res.locals.usuario = usuario;

    // Continua a execução
    next();

  } catch (error) {

    if (
      error instanceof jwt.TokenExpiredError
    ) {
      return res.status(401).json({
        message: "Token expirado"
      });
    }

    return res.status(401).json({
      message: "Token inválido"
    });

  }
}