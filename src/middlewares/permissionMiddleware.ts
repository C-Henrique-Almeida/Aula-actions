import {
  Request,
  Response,
  NextFunction
} from "express";

import { Permission } from "../types/Permission";
import { rolePermissions } from "../config/rolePermissions";

export function permissionMiddleware(
  ...permissoesNecessarias: Permission[]
) {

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

    const permissoesUsuario =
      rolePermissions[usuario.role] as any[];

    const possuiPermissao =
      permissoesNecessarias.every(
        permissao => permissoesUsuario.includes(permissao)
      );

    if (!possuiPermissao) {
      return res.status(403).json({
        message: "Permissão insuficiente"
      });
    }

    next();
  };
}