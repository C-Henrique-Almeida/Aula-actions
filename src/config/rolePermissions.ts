import { Role } from "../types/Role";
import { Permission } from "../types/Permission";

export const rolePermissions: Record<Role, Permission[]> = {

  [Role.ADMIN]: [
    Permission.CURSO_VISUALIZAR,
    Permission.CURSO_CRIAR,
    Permission.CURSO_EDITAR,
    Permission.CURSO_EXCLUIR,

    Permission.USUARIO_VISUALIZAR,
    Permission.USUARIO_CRIAR,
    Permission.USUARIO_EDITAR,
    Permission.USUARIO_EXCLUIR
  ],

  [Role.PROFESSOR]: [
    Permission.CURSO_VISUALIZAR,
    Permission.CURSO_EDITAR
  ],

  [Role.ALUNO]: [
    Permission.CURSO_VISUALIZAR
  ]

};