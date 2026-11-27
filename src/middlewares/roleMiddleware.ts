import {
  Request,
  Response,
  NextFunction
} from "express";

import { Role } from "../types/Role";

export function roleMiddleware(...rolesPermitidas: Role[]) {

  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {

    const usuario = res.locals.usuario;

    if (!usuario) {
      return res.status(401).json({
        message: "Usuário não autenticado"
      });
    }

    if (!rolesPermitidas.includes(usuario.role)) {
      return res.status(403).json({
        message: "Você não possui permissão para acessar este recurso"
      });
    }

    next();
  };
}